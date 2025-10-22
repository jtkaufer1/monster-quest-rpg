import type { Monster } from "./game-data"

export interface GameState {
  player: {
    name: string
    position: { x: number; y: number }
    direction: "up" | "down" | "left" | "right"
    party: Monster[]
    badges: number
  }
  currentMap: string
  inventory: { itemId: string; quantity: number }[]
  flags: Record<string, boolean>
}

export const initialGameState: GameState = {
  player: {
    name: "Red",
    position: { x: 5, y: 5 },
    direction: "down",
    party: [],
    badges: 0,
  },
  currentMap: "hometown",
  inventory: [],
  flags: {},
}
