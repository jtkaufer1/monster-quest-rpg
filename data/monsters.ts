import type { Monster } from "@/lib/types"
import { MOVES } from "./moves"

// Helper function to calculate stats based on level
function calculateStats(baseStat: number, level: number): number {
  return Math.floor((2 * baseStat * level) / 100 + level + 10)
}

// Helper function to create a monster at a specific level
export function createMonster(
  baseMonster: Omit<Monster, "level" | "currentHp" | "maxHp" | "exp" | "expToNextLevel">,
  level: number,
): Monster {
  const maxHp = calculateStats(baseMonster.baseStats.hp, level)
  const expToNextLevel = Math.floor(Math.pow(level + 1, 3))

  return {
    ...baseMonster,
    level,
    currentHp: maxHp,
    maxHp,
    exp: 0,
    expToNextLevel,
    baseStats: {
      hp: calculateStats(baseMonster.baseStats.hp, level),
      attack: calculateStats(baseMonster.baseStats.attack, level),
      defense: calculateStats(baseMonster.baseStats.defense, level),
      specialAttack: calculateStats(baseMonster.baseStats.specialAttack, level),
      specialDefense: calculateStats(baseMonster.baseStats.specialDefense, level),
      speed: calculateStats(baseMonster.baseStats.speed, level),
    },
  }
}

// Base monster templates
export const MONSTER_TEMPLATES = {
  flamepup: {
    id: "flamepup",
    name: "Flamepup",
    types: ["fire" as const],
    baseStats: {
      hp: 39,
      attack: 52,
      defense: 43,
      specialAttack: 60,
      specialDefense: 50,
      speed: 65,
    },
    moves: [MOVES.scratch, MOVES.ember],
    status: "none" as const,
    spriteUrl: "/cute-fire-puppy-monster-pixel-art.jpg",
    backSpriteUrl: "/cute-fire-puppy-monster-pixel-art-back-view.jpg",
    evolutionLevel: 16,
    evolvesInto: "blazehound",
  },
  aquatail: {
    id: "aquatail",
    name: "Aquatail",
    types: ["water" as const],
    baseStats: {
      hp: 44,
      attack: 48,
      defense: 65,
      specialAttack: 50,
      specialDefense: 64,
      speed: 43,
    },
    moves: [MOVES.tackle, MOVES.waterGun],
    status: "none" as const,
    spriteUrl: "/cute-water-turtle-monster-pixel-art.jpg",
    backSpriteUrl: "/cute-water-turtle-monster-pixel-art-back-view.jpg",
    evolutionLevel: 16,
    evolvesInto: "tidalshell",
  },
  leafling: {
    id: "leafling",
    name: "Leafling",
    types: ["grass" as const],
    baseStats: {
      hp: 45,
      attack: 49,
      defense: 49,
      specialAttack: 65,
      specialDefense: 65,
      speed: 45,
    },
    moves: [MOVES.tackle, MOVES.vineWhip],
    status: "none" as const,
    spriteUrl: "/cute-grass-plant-monster-pixel-art.jpg",
    backSpriteUrl: "/cute-grass-plant-monster-pixel-art-back-view.jpg",
    evolutionLevel: 16,
    evolvesInto: "verdantbeast",
  },
  sparkrat: {
    id: "sparkrat",
    name: "Sparkrat",
    types: ["electric" as const],
    baseStats: {
      hp: 35,
      attack: 55,
      defense: 40,
      specialAttack: 50,
      specialDefense: 50,
      speed: 90,
    },
    moves: [MOVES.tackle, MOVES.thunderShock],
    status: "none" as const,
    spriteUrl: "/cute-electric-mouse-monster-pixel-art.jpg",
    backSpriteUrl: "/cute-electric-mouse-monster-pixel-art-back-view.jpg",
  },
  mindmoth: {
    id: "mindmoth",
    name: "Mindmoth",
    types: ["psychic" as const],
    baseStats: {
      hp: 40,
      attack: 35,
      defense: 30,
      specialAttack: 100,
      specialDefense: 55,
      speed: 70,
    },
    moves: [MOVES.confusion],
    status: "none" as const,
    spriteUrl: "/cute-psychic-moth-monster-pixel-art.jpg",
    backSpriteUrl: "/cute-psychic-moth-monster-pixel-art-back-view.jpg",
  },
  rockpup: {
    id: "rockpup",
    name: "Rockpup",
    types: ["ground" as const],
    baseStats: {
      hp: 50,
      attack: 80,
      defense: 95,
      specialAttack: 10,
      specialDefense: 45,
      speed: 35,
    },
    moves: [MOVES.tackle],
    status: "none" as const,
    spriteUrl: "/cute-rock-ground-monster-pixel-art.jpg",
    backSpriteUrl: "/cute-rock-ground-monster-pixel-art-back-view.jpg",
  },
  blazehound: {
    id: "blazehound",
    name: "Blazehound",
    types: ["fire" as const],
    baseStats: {
      hp: 58,
      attack: 64,
      defense: 58,
      specialAttack: 80,
      specialDefense: 65,
      speed: 80,
    },
    moves: [MOVES.scratch, MOVES.ember, MOVES.flamethrower],
    status: "none" as const,
    spriteUrl: "/evolved-fire-dog-monster-pixel-art.jpg",
    backSpriteUrl: "/evolved-fire-dog-monster-pixel-art-back-view.jpg",
  },
  tidalshell: {
    id: "tidalshell",
    name: "Tidalshell",
    types: ["water" as const],
    baseStats: {
      hp: 59,
      attack: 63,
      defense: 80,
      specialAttack: 65,
      specialDefense: 80,
      speed: 58,
    },
    moves: [MOVES.tackle, MOVES.waterGun, MOVES.hydroPump],
    status: "none" as const,
    spriteUrl: "/evolved-water-turtle-monster-pixel-art.jpg",
    backSpriteUrl: "/placeholder.svg?height=96&width=96",
  },
  verdantbeast: {
    id: "verdantbeast",
    name: "Verdantbeast",
    types: ["grass" as const],
    baseStats: {
      hp: 60,
      attack: 62,
      defense: 63,
      specialAttack: 80,
      specialDefense: 80,
      speed: 60,
    },
    moves: [MOVES.tackle, MOVES.vineWhip, MOVES.solarBeam],
    status: "none" as const,
    spriteUrl: "/placeholder.svg?height=96&width=96",
    backSpriteUrl: "/placeholder.svg?height=96&width=96",
  },
  normalbird: {
    id: "normalbird",
    name: "Normalbird",
    types: ["normal", "flying" as const],
    baseStats: {
      hp: 40,
      attack: 45,
      defense: 40,
      specialAttack: 35,
      specialDefense: 35,
      speed: 56,
    },
    moves: [MOVES.tackle],
    status: "none" as const,
    spriteUrl: "/placeholder.svg?height=96&width=96",
    backSpriteUrl: "/placeholder.svg?height=96&width=96",
  },
}
