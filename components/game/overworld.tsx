"use client"

import { useState, useEffect, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { maps, tileProperties } from "@/lib/map-data"
import type { GameState } from "@/lib/game-state"
import { DialogueBox } from "./dialogue-box"

interface OverworldProps {
  gameState: GameState
  onStateChange: (state: GameState) => void
  onEncounter: () => void
  onGymChallenge?: (gymLeaderId: string) => void
}

export function Overworld({ gameState, onStateChange, onEncounter, onGymChallenge }: OverworldProps) {
  const [dialogue, setDialogue] = useState<string[] | null>(null)
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [pendingGymChallenge, setPendingGymChallenge] = useState<string | null>(null)

  const currentMap = maps[gameState.currentMap]

  const getTileColor = (tile: string): string => {
    switch (tile) {
      case "grass":
        return "bg-[oklch(0.62_0.15_140)]"
      case "path":
        return "bg-[oklch(0.75_0.02_80)]"
      case "water":
        return "bg-[oklch(0.58_0.16_235)]"
      case "building":
        return "bg-[oklch(0.6_0.22_25)]"
      case "door":
        return "bg-[oklch(0.4_0.1_30)]"
      case "tree":
        return "bg-[oklch(0.45_0.12_140)]"
      case "flower":
        return "bg-[oklch(0.8_0.15_90)]"
      default:
        return "bg-muted"
    }
  }

  const movePlayer = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      if (dialogue) return

      const newPosition = { ...gameState.player.position }
      switch (direction) {
        case "up":
          newPosition.y -= 1
          break
        case "down":
          newPosition.y += 1
          break
        case "left":
          newPosition.x -= 1
          break
        case "right":
          newPosition.x += 1
          break
      }

      if (
        newPosition.x < 0 ||
        newPosition.x >= currentMap.width ||
        newPosition.y < 0 ||
        newPosition.y >= currentMap.height
      ) {
        return
      }

      const tile = currentMap.tiles[newPosition.y][newPosition.x]
      const tileProps = tileProperties[tile]
      if (!tileProps.walkable) {
        return
      }

      const npc = currentMap.npcs.find((n) => n.position.x === newPosition.x && n.position.y === newPosition.y)
      if (npc) {
        if (npc.isGymLeader && npc.gymLeaderId) {
          setDialogue([...npc.dialogue, "Do you want to challenge me?"])
          setPendingGymChallenge(npc.gymLeaderId)
        } else {
          setDialogue(npc.dialogue)
        }
        setDialogueIndex(0)
        return
      }

      const newState = {
        ...gameState,
        player: {
          ...gameState.player,
          position: newPosition,
          direction,
        },
      }
      onStateChange(newState)

      if (tileProps.encounterRate && Math.random() < tileProps.encounterRate) {
        setTimeout(() => onEncounter(), 300)
      }
    },
    [gameState, currentMap, dialogue, onStateChange, onEncounter],
  )

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (dialogue) {
        if (e.key === "Enter" || e.key === " ") {
          if (dialogueIndex < dialogue.length - 1) {
            setDialogueIndex(dialogueIndex + 1)
          } else {
            if (pendingGymChallenge) {
              if (onGymChallenge) {
                onGymChallenge(pendingGymChallenge)
              }
              setPendingGymChallenge(null)
            }
            setDialogue(null)
            setDialogueIndex(0)
          }
        }
        return
      }

      switch (e.key) {
        case "ArrowUp":
        case "w":
          movePlayer("up")
          break
        case "ArrowDown":
        case "s":
          movePlayer("down")
          break
        case "ArrowLeft":
        case "a":
          movePlayer("left")
          break
        case "ArrowRight":
        case "d":
          movePlayer("right")
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [movePlayer, dialogue, dialogueIndex, pendingGymChallenge])

  const viewportWidth = 11
  const viewportHeight = 9
  const startX = Math.max(
    0,
    Math.min(gameState.player.position.x - Math.floor(viewportWidth / 2), currentMap.width - viewportWidth),
  )
  const startY = Math.max(
    0,
    Math.min(gameState.player.position.y - Math.floor(viewportHeight / 2), currentMap.height - viewportHeight),
  )

  const TILE_SIZE = 32

  return (
    <div className="flex flex-col items-center gap-4">
      <Card className="p-4 bg-card">
        <div className="relative" style={{ width: viewportWidth * TILE_SIZE, height: viewportHeight * TILE_SIZE }}>
          {currentMap.tiles.slice(startY, startY + viewportHeight).map((row, y) => (
            <div key={y} className="flex">
              {row.slice(startX, startX + viewportWidth).map((tile, x) => (
                <div
                  key={`${x}-${y}`}
                  className={`${getTileColor(tile)} border border-border/20`}
                  style={{ width: TILE_SIZE, height: TILE_SIZE }}
                />
              ))}
            </div>
          ))}

          {currentMap.npcs
            .filter(
              (npc) =>
                npc.position.x >= startX &&
                npc.position.x < startX + viewportWidth &&
                npc.position.y >= startY &&
                npc.position.y < startY + viewportHeight,
            )
            .map((npc) => (
              <div
                key={npc.id}
                className="absolute pixel-art"
                style={{
                  left: (npc.position.x - startX) * TILE_SIZE,
                  top: (npc.position.y - startY) * TILE_SIZE,
                  width: TILE_SIZE,
                  height: TILE_SIZE,
                }}
              >
                <img src={npc.sprite || "/placeholder.svg"} alt={npc.name} className="w-full h-full" />
              </div>
            ))}

          <div
            className="absolute pixel-art"
            style={{
              left: (gameState.player.position.x - startX) * TILE_SIZE,
              top: (gameState.player.position.y - startY) * TILE_SIZE,
              width: TILE_SIZE,
              height: TILE_SIZE,
            }}
          >
            <div className="w-full h-full bg-primary rounded-sm flex items-center justify-center text-primary-foreground text-xs">
              {gameState.player.direction === "up" && "↑"}
              {gameState.player.direction === "down" && "↓"}
              {gameState.player.direction === "left" && "←"}
              {gameState.player.direction === "right" && "→"}
            </div>
          </div>
        </div>
      </Card>

      <div className="text-xs text-muted-foreground text-center">Use arrow keys or WASD to move</div>

      {dialogue && (
        <DialogueBox
          text={dialogue[dialogueIndex]}
          onNext={() => {
            if (dialogueIndex < dialogue.length - 1) {
              setDialogueIndex(dialogueIndex + 1)
            } else {
              if (pendingGymChallenge) {
                if (onGymChallenge) {
                  onGymChallenge(pendingGymChallenge)
                }
                setPendingGymChallenge(null)
              }
              setDialogue(null)
              setDialogueIndex(0)
            }
          }}
          hasMore={dialogueIndex < dialogue.length - 1}
        />
      )}
    </div>
  )
}
