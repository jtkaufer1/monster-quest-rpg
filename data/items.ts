import type { Item } from "@/lib/types"

export const ITEMS: Record<string, Item> = {
  potion: {
    id: "potion",
    name: "Potion",
    type: "healing",
    description: "Restores 20 HP to a monster.",
    effect: {
      type: "heal-hp",
      value: 20,
    },
  },
  superPotion: {
    id: "superPotion",
    name: "Super Potion",
    type: "healing",
    description: "Restores 50 HP to a monster.",
    effect: {
      type: "heal-hp",
      value: 50,
    },
  },
  hyperPotion: {
    id: "hyperPotion",
    name: "Hyper Potion",
    type: "healing",
    description: "Restores 200 HP to a monster.",
    effect: {
      type: "heal-hp",
      value: 200,
    },
  },
  captureOrb: {
    id: "captureOrb",
    name: "Capture Orb",
    type: "capture",
    description: "A device for catching wild monsters.",
    effect: {
      type: "capture",
    },
  },
  greatOrb: {
    id: "greatOrb",
    name: "Great Orb",
    type: "capture",
    description: "A better device for catching wild monsters.",
    effect: {
      type: "capture",
    },
  },
  ultraOrb: {
    id: "ultraOrb",
    name: "Ultra Orb",
    type: "capture",
    description: "An ultra-high performance device for catching wild monsters.",
    effect: {
      type: "capture",
    },
  },
  antidote: {
    id: "antidote",
    name: "Antidote",
    type: "healing",
    description: "Cures a monster of poison.",
    effect: {
      type: "cure-status",
    },
  },
  awakening: {
    id: "awakening",
    name: "Awakening",
    type: "healing",
    description: "Wakes up a sleeping monster.",
    effect: {
      type: "cure-status",
    },
  },
  revive: {
    id: "revive",
    name: "Revive",
    type: "healing",
    description: "Revives a fainted monster with half HP.",
    effect: {
      type: "revive",
      value: 0.5,
    },
  },
}
