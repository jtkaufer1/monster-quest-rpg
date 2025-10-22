import type { GameState } from "./game-state"

const SAVE_KEY = "monster_quest_save"

export function saveGame(gameState: GameState): boolean {
  try {
    const saveData = {
      ...gameState,
      savedAt: new Date().toISOString(),
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData))
    return true
  } catch (error) {
    console.error("Failed to save game:", error)
    return false
  }
}

export function loadGame(): GameState | null {
  try {
    const savedData = localStorage.getItem(SAVE_KEY)
    if (!savedData) return null

    const gameState = JSON.parse(savedData) as GameState & { savedAt: string }
    return gameState
  } catch (error) {
    console.error("Failed to load game:", error)
    return null
  }
}

export function deleteSave(): boolean {
  try {
    localStorage.removeItem(SAVE_KEY)
    return true
  } catch (error) {
    console.error("Failed to delete save:", error)
    return false
  }
}

export function hasSaveData(): boolean {
  try {
    return localStorage.getItem(SAVE_KEY) !== null
  } catch {
    return false
  }
}

export function getSaveInfo(): { savedAt: string; playerName: string; badges: number } | null {
  try {
    const savedData = localStorage.getItem(SAVE_KEY)
    if (!savedData) return null

    const gameState = JSON.parse(savedData) as GameState & { savedAt: string }
    return {
      savedAt: gameState.savedAt,
      playerName: gameState.player.name,
      badges: gameState.player.badges,
    }
  } catch {
    return null
  }
}
