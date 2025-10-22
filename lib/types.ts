export type MonsterType =
  | "normal"
  | "fire"
  | "water"
  | "grass"
  | "electric"
  | "psychic"
  | "fighting"
  | "flying"
  | "poison"
  | "ground"

export type StatusEffect = "none" | "poison" | "paralysis" | "burn" | "sleep"

export interface Stats {
  hp: number
  attack: number
  defense: number
  specialAttack: number
  specialDefense: number
  speed: number
}

export interface Move {
  id: string
  name: string
  type: MonsterType
  power: number
  accuracy: number
  pp: number
  maxPp: number
  category: "physical" | "special" | "status"
  effect?: {
    type: "damage" | "status" | "stat-change"
    target: "self" | "opponent"
    statusEffect?: StatusEffect
    statChange?: {
      stat: keyof Stats
      stages: number
    }
  }
}

export interface Monster {
  id: string
  name: string
  types: MonsterType[]
  baseStats: Stats
  level: number
  currentHp: number
  maxHp: number
  exp: number
  expToNextLevel: number
  moves: Move[]
  status: StatusEffect
  spriteUrl: string
  backSpriteUrl?: string
  evolutionLevel?: number
  evolvesInto?: string
}

export interface Item {
  id: string
  name: string
  type: "healing" | "capture" | "battle" | "key"
  description: string
  effect?: {
    type: "heal-hp" | "cure-status" | "capture" | "revive"
    value?: number
  }
}

export interface Trainer {
  id: string
  name: string
  avatarUrl: string
  party: Monster[]
  badges: string[]
  inventory: { item: Item; quantity: number }[]
  money: number
}

export interface NPC {
  id: string
  name: string
  spriteUrl: string
  dialogue: string[]
  isTrainer: boolean
  party?: Monster[]
}

export interface MapTile {
  type: "grass" | "water" | "path" | "building" | "tree" | "rock" | "door"
  walkable: boolean
  encounterRate?: number
}

export interface GameMap {
  id: string
  name: string
  width: number
  height: number
  tiles: MapTile[][]
  npcs: { npc: NPC; x: number; y: number }[]
  connections: {
    direction: "north" | "south" | "east" | "west"
    toMap: string
    fromX: number
    fromY: number
    toX: number
    toY: number
  }[]
}

export interface BattleState {
  playerMonster: Monster
  opponentMonster: Monster
  turn: "player" | "opponent"
  battleLog: string[]
  isWild: boolean
  canCapture: boolean
  isComplete: boolean
  winner?: "player" | "opponent"
}

export interface GameState {
  trainer: Trainer
  currentMap: string
  playerPosition: { x: number; y: number }
  inBattle: boolean
  battleState?: BattleState
  savedAt?: Date
}
