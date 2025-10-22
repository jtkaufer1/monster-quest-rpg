"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { saveGame, getSaveInfo } from "@/lib/save-system"
import type { GameState } from "@/lib/game-state"
import { useState, useEffect } from "react"

interface SaveMenuProps {
  gameState: GameState
  onClose: () => void
}

export function SaveMenu({ gameState, onClose }: SaveMenuProps) {
  const [saveInfo, setSaveInfo] = useState<{ savedAt: string; playerName: string; badges: number } | null>(null)
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    setSaveInfo(getSaveInfo())
  }, [])

  const handleSave = () => {
    const success = saveGame(gameState)
    if (success) {
      setJustSaved(true)
      setSaveInfo(getSaveInfo())
      setTimeout(() => {
        setJustSaved(false)
      }, 2000)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString()
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className="p-6 max-w-md w-full space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Save Game</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

        <div className="space-y-4">
          {saveInfo && (
            <div className="p-4 bg-muted rounded-lg space-y-2">
              <h3 className="font-bold text-sm">Current Save</h3>
              <div className="text-xs space-y-1">
                <p>
                  <span className="text-muted-foreground">Player:</span> {saveInfo.playerName}
                </p>
                <p>
                  <span className="text-muted-foreground">Badges:</span> {saveInfo.badges}
                </p>
                <p>
                  <span className="text-muted-foreground">Last Saved:</span> {formatDate(saveInfo.savedAt)}
                </p>
              </div>
            </div>
          )}

          <Button onClick={handleSave} className="w-full" disabled={justSaved}>
            {justSaved ? "Game Saved!" : "Save Game"}
          </Button>

          {!saveInfo && (
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              No save data found. Click Save Game to create your first save.
            </p>
          )}
        </div>
      </Card>
    </div>
  )
}
