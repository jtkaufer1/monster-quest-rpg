import type { Monster, Move } from "./game-data"
import { typeEffectiveness } from "./game-data"

export interface BattleState {
  playerMonster: Monster
  enemyMonster: Monster
  turn: "player" | "enemy"
  battleLog: string[]
  isComplete: boolean
  winner: "player" | "enemy" | null
}

export function calculateDamage(attacker: Monster, defender: Monster, move: Move): number {
  // Base damage calculation
  const level = attacker.level
  const attack = attacker.stats.attack
  const defense = defender.stats.defense
  const power = move.power

  // Calculate base damage
  let damage = ((2 * level) / 5 + 2) * power * (attack / defense)
  damage = Math.floor(damage / 50) + 2

  // Apply type effectiveness
  let effectiveness = 1
  for (const defenderType of defender.types) {
    const typeChart = typeEffectiveness[move.type]
    if (typeChart && typeChart[defenderType] !== undefined) {
      effectiveness *= typeChart[defenderType]!
    }
  }

  damage = Math.floor(damage * effectiveness)

  // Add random factor (85-100%)
  const randomFactor = 0.85 + Math.random() * 0.15
  damage = Math.floor(damage * randomFactor)

  return Math.max(1, damage)
}

export function getEffectivenessMessage(effectiveness: number): string {
  if (effectiveness > 1) return "It's super effective!"
  if (effectiveness < 1 && effectiveness > 0) return "It's not very effective..."
  if (effectiveness === 0) return "It has no effect!"
  return ""
}

export function calculateTypeEffectiveness(moveType: string, defenderTypes: string[]): number {
  let effectiveness = 1
  for (const defenderType of defenderTypes) {
    const typeChart = typeEffectiveness[moveType as keyof typeof typeEffectiveness]
    if (typeChart && typeChart[defenderType as keyof typeof typeChart] !== undefined) {
      effectiveness *= typeChart[defenderType as keyof typeof typeChart]!
    }
  }
  return effectiveness
}

export function checkAccuracy(move: Move): boolean {
  return Math.random() * 100 < move.accuracy
}

export function calculateExpGain(defeatedMonster: Monster, participatingMonster: Monster): number {
  const baseExp = defeatedMonster.level * 50
  const levelDiff = Math.max(1, defeatedMonster.level - participatingMonster.level + 1)
  return Math.floor(baseExp * levelDiff * 0.5)
}

export function checkLevelUp(monster: Monster): boolean {
  const expNeeded = Math.pow(monster.level, 3)
  return monster.exp >= expNeeded
}
