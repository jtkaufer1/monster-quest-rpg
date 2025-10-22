"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Overworld } from "@/components/game/overworld"
import { BattleScreen } from "@/components/game/battle-screen"
import { GymBattle } from "@/components/game/gym-battle"
import { PartyMenu } from "@/components/game/party-menu"
import { InventoryMenu } from "@/components/game/inventory-menu"
import { SaveMenu } from "@/components/game/save-menu"
import { initialGameState } from "@/lib/game-state"
import { createMonster } from "@/lib/game-data"
import { applyItem } from "@/lib/items"
import { gymLeaders } from "@/lib/gym-data"
import { loadGame, hasSaveData } from "@/lib/save-system"
import type { GameState } from "@/lib/game-state"
import type { Monster } from "@/lib/game-data"

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false)
  const [gameState, setGameState] = useState<GameState>(initialGameState)
  const [inBattle, setInBattle] = useState(false)
  const [inGymBattle, setInGymBattle] = useState(false)
  const [currentGymLeader, setCurrentGymLeader] = useState<string | null>(null)
  const [wildMonster, setWildMonster] = useState<Monster | null>(null)
  const [showPartyMenu, setShowPartyMenu] = useState(false)
  const [showInventory, setShowInventory] = useState(false)
  const [showSaveMenu, setShowSaveMenu] = useState(false)
  const [hasSave, setHasSave] = useState(false)

  useEffect(() => {
    setHasSave(hasSaveData())
  }, [])

  const startGame = () => {
    const starter1 = createMonster("flamepup", 5)
    const starter2 = createMonster("aquafin", 4)
    const starter3 = createMonster("leafling", 6)
    setGameState({
      ...initialGameState,
      player: {
        ...initialGameState.player,
        party: [starter1, starter2, starter3],
      },
      inventory: [
        { itemId: "potion", quantity: 5 },
        { itemId: "superPotion", quantity: 2 },
        { itemId: "monsterBall", quantity: 10 },
        { itemId: "revive", quantity: 1 },
      ],
    })
    setGameStarted(true)
  }

  const loadSavedGame = () => {
    const savedState = loadGame()
    if (savedState) {
      setGameState(savedState)
      setGameStarted(true)
    }
  }

  const handleEncounter = () => {
    const wildMonsters = ["flamepup", "aquafin", "leafling", "sparkrat", "mindmoth"]
    const randomMonster = wildMonsters[Math.floor(Math.random() * wildMonsters.length)]
    const level = Math.floor(Math.random() * 3) + 3
    const wild = createMonster(randomMonster, level)
    setWildMonster(wild)
    setInBattle(true)
  }

  const handleGymChallenge = (gymLeaderId: string) => {
    setCurrentGymLeader(gymLeaderId)
    setInGymBattle(true)
  }

  const handleBattleEnd = (won: boolean, updatedPlayerMonster: Monster) => {
    if (won) {
      const updatedParty = gameState.player.party.map((mon) =>
        mon.id === updatedPlayerMonster.id ? updatedPlayerMonster : mon,
      )
      setGameState({
        ...gameState,
        player: {
          ...gameState.player,
          party: updatedParty,
        },
      })
    }
    setInBattle(false)
    setWildMonster(null)
  }

  const handleGymBattleEnd = (won: boolean, updatedParty: Monster[], earnedBadge?: string) => {
    if (won && earnedBadge) {
      setGameState({
        ...gameState,
        player: {
          ...gameState.player,
          party: updatedParty,
          badges: gameState.player.badges + 1,
        },
        flags: {
          ...gameState.flags,
          [`badge_${earnedBadge}`]: true,
        },
      })
    } else {
      setGameState({
        ...gameState,
        player: {
          ...gameState.player,
          party: updatedParty,
        },
      })
    }
    setInGymBattle(false)
    setCurrentGymLeader(null)
  }

  const handleSwapMonsters = (index1: number, index2: number) => {
    const newParty = [...gameState.player.party]
    ;[newParty[index1], newParty[index2]] = [newParty[index2], newParty[index1]]
    setGameState({
      ...gameState,
      player: {
        ...gameState.player,
        party: newParty,
      },
    })
  }

  const handleUseItem = (itemId: string, monsterIndex: number) => {
    const monster = gameState.player.party[monsterIndex]
    const result = applyItem(itemId, monster)

    if (result.success && result.newHp !== undefined) {
      const updatedParty = gameState.player.party.map((mon, idx) => {
        if (idx === monsterIndex) {
          return { ...mon, currentHp: result.newHp }
        }
        return mon
      })

      setGameState({
        ...gameState,
        player: {
          ...gameState.player,
          party: updatedParty,
        },
      })
    }
  }

  const handleUpdateInventory = (newInventory: { itemId: string; quantity: number }[]) => {
    setGameState({
      ...gameState,
      inventory: newInventory,
    })
  }

  if (!gameStarted) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-primary/20 to-background">
        <Card className="p-8 max-w-md w-full text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-primary text-shadow-pixel">Monster Quest RPG</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Embark on an adventure to become the greatest monster trainer!
            </p>
          </div>
          <div className="space-y-2">
            {hasSave && (
              <Button onClick={loadSavedGame} size="lg" className="w-full bg-transparent" variant="outline">
                Continue Game
              </Button>
            )}
            <Button onClick={startGame} size="lg" className="w-full">
              {hasSave ? "New Game" : "Start Adventure"}
            </Button>
          </div>
        </Card>
      </main>
    )
  }

  if (inGymBattle && currentGymLeader) {
    const gymLeader = gymLeaders[currentGymLeader]
    return <GymBattle playerParty={gameState.player.party} gymLeader={gymLeader} onBattleEnd={handleGymBattleEnd} />
  }

  if (inBattle && wildMonster) {
    return (
      <BattleScreen
        playerMonster={gameState.player.party[0]}
        enemyMonster={wildMonster}
        onBattleEnd={handleBattleEnd}
      />
    )
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-secondary/20 to-background">
      <div className="space-y-4 w-full max-w-4xl">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">{gameState.player.name}</h2>
            <p className="text-xs text-muted-foreground">
              Party: {gameState.player.party.length} | Badges: {gameState.player.badges}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowPartyMenu(true)}>
              Party
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowInventory(true)}>
              Bag
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowSaveMenu(true)}>
              Save
            </Button>
            <div className="text-xs text-muted-foreground">{gameState.currentMap}</div>
          </div>
        </Card>

        <Overworld
          gameState={gameState}
          onStateChange={setGameState}
          onEncounter={handleEncounter}
          onGymChallenge={handleGymChallenge}
        />
      </div>

      {showPartyMenu && (
        <PartyMenu party={gameState.player.party} onClose={() => setShowPartyMenu(false)} onSwap={handleSwapMonsters} />
      )}

      {showInventory && (
        <InventoryMenu
          inventory={gameState.inventory}
          party={gameState.player.party}
          onClose={() => setShowInventory(false)}
          onUseItem={handleUseItem}
          onUpdateInventory={handleUpdateInventory}
        />
      )}

      {showSaveMenu && <SaveMenu gameState={gameState} onClose={() => setShowSaveMenu(false)} />}
    </main>
  )
}
