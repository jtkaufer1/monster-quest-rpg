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
  | "rock"
  | "bug"
  | "ghost"
  | "dragon"

export interface Move {
  id: string
  name: string
  type: MonsterType
  power: number
  accuracy: number
  pp: number
  description: string
}

export interface MonsterData {
  id: string
  name: string
  types: MonsterType[]
  baseStats: {
    hp: number
    attack: number
    defense: number
    speed: number
  }
  learnset: { level: number; moveId: string }[]
  sprite: string
}

export interface Monster extends MonsterData {
  level: number
  currentHp: number
  maxHp: number
  exp: number
  moves: Move[]
  stats: {
    hp: number
    attack: number
    defense: number
    speed: number
  }
}

// Type effectiveness chart
export const typeEffectiveness: Record<MonsterType, Partial<Record<MonsterType, number>>> = {
  normal: { rock: 0.5, ghost: 0, fighting: 2 },
  fire: { fire: 0.5, water: 0.5, grass: 2, bug: 2, rock: 0.5, dragon: 0.5 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5 },
  fighting: { normal: 2, rock: 2, flying: 0.5, psychic: 0.5, bug: 0.5 },
  flying: { grass: 2, fighting: 2, bug: 2, rock: 0.5, electric: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5 },
  ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2 },
  rock: { fire: 2, flying: 2, bug: 2, fighting: 0.5, ground: 0.5 },
  bug: { grass: 2, psychic: 2, fighting: 0.5, flying: 0.5, poison: 0.5, ghost: 0.5, fire: 0.5 },
  ghost: { ghost: 2, psychic: 2, normal: 0 },
  dragon: { dragon: 2 },
}

// Move database
export const moves: Record<string, Move> = {
  tackle: {
    id: "tackle",
    name: "Tackle",
    type: "normal",
    power: 40,
    accuracy: 100,
    pp: 35,
    description: "A physical attack",
  },
  ember: {
    id: "ember",
    name: "Ember",
    type: "fire",
    power: 40,
    accuracy: 100,
    pp: 25,
    description: "A small flame attack",
  },
  waterGun: {
    id: "waterGun",
    name: "Water Gun",
    type: "water",
    power: 40,
    accuracy: 100,
    pp: 25,
    description: "Sprays water at the foe",
  },
  vineWhip: {
    id: "vineWhip",
    name: "Vine Whip",
    type: "grass",
    power: 45,
    accuracy: 100,
    pp: 25,
    description: "Strikes with vines",
  },
  thunderShock: {
    id: "thunderShock",
    name: "Thunder Shock",
    type: "electric",
    power: 40,
    accuracy: 100,
    pp: 30,
    description: "An electric shock attack",
  },
  psychic: {
    id: "psychic",
    name: "Psychic",
    type: "psychic",
    power: 90,
    accuracy: 100,
    pp: 10,
    description: "A powerful psychic attack",
  },
  flamethrower: {
    id: "flamethrower",
    name: "Flamethrower",
    type: "fire",
    power: 90,
    accuracy: 100,
    pp: 15,
    description: "A powerful flame attack",
  },
  hydroPump: {
    id: "hydroPump",
    name: "Hydro Pump",
    type: "water",
    power: 110,
    accuracy: 80,
    pp: 5,
    description: "A powerful water blast",
  },
}

// Monster database
export const monsterData: Record<string, MonsterData> = {
  flamepup: {
    id: "flamepup",
    name: "Flamepup",
    types: ["fire"],
    baseStats: { hp: 39, attack: 52, defense: 43, speed: 65 },
    learnset: [
      { level: 1, moveId: "tackle" },
      { level: 1, moveId: "ember" },
      { level: 16, moveId: "flamethrower" },
    ],
    sprite: "/cute-fire-puppy-monster-pixel-art.jpg",
  },
  aquafin: {
    id: "aquafin",
    name: "Aquafin",
    types: ["water"],
    baseStats: { hp: 44, attack: 48, defense: 65, speed: 43 },
    learnset: [
      { level: 1, moveId: "tackle" },
      { level: 1, moveId: "waterGun" },
      { level: 16, moveId: "hydroPump" },
    ],
    sprite: "/cute-water-fish-monster-pixel-art.jpg",
  },
  leafling: {
    id: "leafling",
    name: "Leafling",
    types: ["grass"],
    baseStats: { hp: 45, attack: 49, defense: 49, speed: 45 },
    learnset: [
      { level: 1, moveId: "tackle" },
      { level: 1, moveId: "vineWhip" },
    ],
    sprite: "/cute-grass-plant-monster-pixel-art.jpg",
  },
  sparkrat: {
    id: "sparkrat",
    name: "Sparkrat",
    types: ["electric"],
    baseStats: { hp: 35, attack: 55, defense: 40, speed: 90 },
    learnset: [
      { level: 1, moveId: "tackle" },
      { level: 1, moveId: "thunderShock" },
    ],
    sprite: "/cute-electric-mouse-monster-pixel-art.jpg",
  },
  mindmoth: {
    id: "mindmoth",
    name: "Mindmoth",
    types: ["psychic", "flying"],
    baseStats: { hp: 60, attack: 50, defense: 70, speed: 65 },
    learnset: [
      { level: 1, moveId: "tackle" },
      { level: 10, moveId: "psychic" },
    ],
    sprite: "/cute-psychic-moth-monster-pixel-art.jpg",
  },
}

// Helper function to create a monster instance
export function createMonster(monsterId: string, level: number): Monster {
  const data = monsterData[monsterId]
  if (!data) throw new Error(`Monster ${monsterId} not found`)

  const stats = {
    hp: Math.floor((data.baseStats.hp * 2 * level) / 100 + level + 10),
    attack: Math.floor((data.baseStats.attack * 2 * level) / 100 + 5),
    defense: Math.floor((data.baseStats.defense * 2 * level) / 100 + 5),
    speed: Math.floor((data.baseStats.speed * 2 * level) / 100 + 5),
  }

  const availableMoves = data.learnset
    .filter((learn) => learn.level <= level)
    .map((learn) => moves[learn.moveId])
    .slice(-4)

  return {
    ...data,
    level,
    currentHp: stats.hp,
    maxHp: stats.hp,
    exp: 0,
    moves: availableMoves,
    stats,
  }
}
