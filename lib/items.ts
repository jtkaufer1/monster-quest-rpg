export type ItemCategory = "healing" | "capture" | "battle" | "key"

export interface Item {
  id: string
  name: string
  description: string
  category: ItemCategory
  effect: string
  price: number
  sprite?: string
}

export const items: Record<string, Item> = {
  potion: {
    id: "potion",
    name: "Potion",
    description: "Restores 20 HP to a monster",
    category: "healing",
    effect: "heal_20",
    price: 100,
    sprite: "/potion-item-pixel.jpg",
  },
  superPotion: {
    id: "superPotion",
    name: "Super Potion",
    description: "Restores 50 HP to a monster",
    category: "healing",
    effect: "heal_50",
    price: 300,
    sprite: "/super-potion-item-pixel.jpg",
  },
  hyperPotion: {
    id: "hyperPotion",
    name: "Hyper Potion",
    description: "Restores 100 HP to a monster",
    category: "healing",
    effect: "heal_100",
    price: 600,
    sprite: "/hyper-potion-item-pixel.jpg",
  },
  revive: {
    id: "revive",
    name: "Revive",
    description: "Revives a fainted monster with half HP",
    category: "healing",
    effect: "revive_half",
    price: 500,
    sprite: "/revive-item-pixel.jpg",
  },
  monsterBall: {
    id: "monsterBall",
    name: "Monster Ball",
    description: "A device for catching wild monsters",
    category: "capture",
    effect: "capture_1x",
    price: 200,
    sprite: "/monster-ball-pixel.jpg",
  },
  greatBall: {
    id: "greatBall",
    name: "Great Ball",
    description: "A better device for catching wild monsters",
    category: "capture",
    effect: "capture_1.5x",
    price: 600,
    sprite: "/great-ball-pixel.jpg",
  },
  ultraBall: {
    id: "ultraBall",
    name: "Ultra Ball",
    description: "An ultra-high performance device for catching wild monsters",
    category: "capture",
    effect: "capture_2x",
    price: 1200,
    sprite: "/ultra-ball-pixel.jpg",
  },
}

export function applyItem(itemId: string, target: any): { success: boolean; message: string; newHp?: number } {
  const item = items[itemId]
  if (!item) return { success: false, message: "Item not found" }

  switch (item.effect) {
    case "heal_20":
      if (target.currentHp === 0) return { success: false, message: `${target.name} has fainted!` }
      if (target.currentHp === target.maxHp) return { success: false, message: `${target.name} is already at full HP!` }
      const newHp20 = Math.min(target.currentHp + 20, target.maxHp)
      return { success: true, message: `${target.name} restored ${newHp20 - target.currentHp} HP!`, newHp: newHp20 }

    case "heal_50":
      if (target.currentHp === 0) return { success: false, message: `${target.name} has fainted!` }
      if (target.currentHp === target.maxHp) return { success: false, message: `${target.name} is already at full HP!` }
      const newHp50 = Math.min(target.currentHp + 50, target.maxHp)
      return { success: true, message: `${target.name} restored ${newHp50 - target.currentHp} HP!`, newHp: newHp50 }

    case "heal_100":
      if (target.currentHp === 0) return { success: false, message: `${target.name} has fainted!` }
      if (target.currentHp === target.maxHp) return { success: false, message: `${target.name} is already at full HP!` }
      const newHp100 = Math.min(target.currentHp + 100, target.maxHp)
      return { success: true, message: `${target.name} restored ${newHp100 - target.currentHp} HP!`, newHp: newHp100 }

    case "revive_half":
      if (target.currentHp > 0) return { success: false, message: `${target.name} hasn't fainted!` }
      const reviveHp = Math.floor(target.maxHp / 2)
      return { success: true, message: `${target.name} was revived!`, newHp: reviveHp }

    default:
      return { success: false, message: "Item effect not implemented" }
  }
}
