import type { Monster, MonsterType, Move } from "./types"

// Type effectiveness chart
const TYPE_CHART: Record<MonsterType, { strong: MonsterType[]; weak: MonsterType[]; immune: MonsterType[] }> = {
  normal: { strong: [], weak: [], immune: [] },
  fire: { strong: ["grass"], weak: ["water", "ground"], immune: [] },
  water: { strong: ["fire", "ground"], weak: ["grass", "electric"], immune: [] },
  grass: { strong: ["water", "ground"], weak: ["fire", "flying", "poison"], immune: [] },
  electric: { strong: ["water", "flying"], weak: ["ground"], immune: ["ground"] },
  psychic: { strong: ["fighting", "poison"], weak: [], immune: [] },
  fighting: { strong: ["normal"], weak: ["flying", "psychic"], immune: [] },
  flying: { strong: ["grass", "fighting"], weak: ["electric"], immune: ["ground"] },
  poison: { strong: ["grass"], weak: ["ground", "psychic"], immune: [] },
  ground: { strong: ["fire", "electric", "poison"], weak: ["water", "grass"], immune: ["electric"] },
}

export function getTypeEffectiveness(attackType: MonsterType, defenderTypes: MonsterType[]): number {
  let effectiveness = 1

  for (const defenderType of defenderTypes) {
    const typeData = TYPE_CHART[attackType]

    if (typeData.immune.includes(defenderType)) {
      return 0
    }

    if (typeData.strong.includes(defenderType)) {
      effectiveness *= 2
    }

    if (typeData.weak.includes(defenderType)) {
      effectiveness *= 0.5
    }
  }

  return effectiveness
}

export function calculateDamage(
  attacker: Monster,
  defender: Monster,
  move: Move,
): { damage: number; effectiveness: number; isCritical: boolean } {
  // Random variance (85-100%)
  const randomFactor = Math.random() * 0.15 + 0.85

  // Critical hit (6.25% chance)
  const isCritical = Math.random() < 0.0625
  const criticalMultiplier = isCritical ? 1.5 : 1

  // Type effectiveness
  const effectiveness = getTypeEffectiveness(move.type, defender.types)

  // STAB (Same Type Attack Bonus)
  const stab = attacker.types.includes(move.type) ? 1.5 : 1

  // Calculate damage
  const attackStat = move.category === "physical" ? attacker.baseStats.attack : attacker.baseStats.specialAttack
  const defenseStat = move.category === "physical" ? defender.baseStats.defense : defender.baseStats.specialDefense

  const baseDamage = (((2 * attacker.level) / 5 + 2) * move.power * (attackStat / defenseStat)) / 50 + 2
  const damage = Math.floor(baseDamage * stab * effectiveness * criticalMultiplier * randomFactor)

  return { damage: Math.max(1, damage), effectiveness, isCritical }
}

export function calculateExpGain(defeatedMonster: Monster, isWild: boolean): number {
  const baseExp = 50
  const levelMultiplier = defeatedMonster.level
  const wildMultiplier = isWild ? 1 : 1.5

  return Math.floor((baseExp * levelMultiplier * wildMultiplier) / 7)
}

export function calculateCaptureRate(monster: Monster, orbType: "captureOrb" | "greatOrb" | "ultraOrb"): number {
  const hpFactor = (monster.maxHp - monster.currentHp) / monster.maxHp
  const levelFactor = 1 - monster.level / 100

  const orbMultiplier = {
    captureOrb: 1,
    greatOrb: 1.5,
    ultraOrb: 2,
  }[orbType]

  const baseRate = 0.3
  const captureRate = baseRate * (1 + hpFactor) * (1 + levelFactor * 0.5) * orbMultiplier

  return Math.min(0.95, captureRate)
}
