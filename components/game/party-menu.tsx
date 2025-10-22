"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Monster } from "@/lib/game-data"
import { X } from "lucide-react"

interface PartyMenuProps {
  party: Monster[]
  onClose: () => void
  onSwap?: (index1: number, index2: number) => void
}

export function PartyMenu({ party, onClose, onSwap }: PartyMenuProps) {
  const [selectedMonster, setSelectedMonster] = useState<Monster | null>(null)
  const [swapMode, setSwapMode] = useState(false)
  const [firstSwapIndex, setFirstSwapIndex] = useState<number | null>(null)

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      fire: "bg-[oklch(0.62_0.2_35)]",
      water: "bg-[oklch(0.58_0.16_235)]",
      grass: "bg-[oklch(0.62_0.15_140)]",
      electric: "bg-[oklch(0.8_0.15_90)]",
      psychic: "bg-[oklch(0.65_0.18_320)]",
      normal: "bg-[oklch(0.75_0.02_80)]",
      fighting: "bg-[oklch(0.6_0.22_25)]",
      flying: "bg-[oklch(0.7_0.12_240)]",
      poison: "bg-[oklch(0.55_0.18_320)]",
      ground: "bg-[oklch(0.65_0.15_70)]",
      rock: "bg-[oklch(0.6_0.1_60)]",
      bug: "bg-[oklch(0.65_0.15_140)]",
      ghost: "bg-[oklch(0.45_0.15_280)]",
      dragon: "bg-[oklch(0.55_0.2_280)]",
    }
    return colors[type] || "bg-muted"
  }

  const handleMonsterClick = (monster: Monster, index: number) => {
    if (swapMode) {
      if (firstSwapIndex === null) {
        setFirstSwapIndex(index)
      } else {
        if (onSwap && firstSwapIndex !== index) {
          onSwap(firstSwapIndex, index)
        }
        setSwapMode(false)
        setFirstSwapIndex(null)
      }
    } else {
      setSelectedMonster(monster)
    }
  }

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="min-h-screen flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Your Party</h2>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            {onSwap && (
              <div className="flex gap-2">
                <Button
                  variant={swapMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSwapMode(!swapMode)
                    setFirstSwapIndex(null)
                  }}
                >
                  {swapMode ? "Cancel Swap" : "Swap Order"}
                </Button>
                {swapMode && firstSwapIndex !== null && (
                  <p className="text-sm text-muted-foreground flex items-center">Select another monster to swap with</p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {party.map((monster, index) => (
                <Card
                  key={index}
                  className={`p-4 cursor-pointer hover:border-primary transition-colors ${
                    firstSwapIndex === index ? "border-primary border-2" : ""
                  }`}
                  onClick={() => handleMonsterClick(monster, index)}
                >
                  <div className="flex gap-4">
                    <div className="pixel-art w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <img
                        src={monster.sprite || "/placeholder.svg"}
                        alt={monster.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold">{monster.name}</h3>
                          <p className="text-xs text-muted-foreground">Lv. {monster.level}</p>
                        </div>
                        <div className="flex gap-1">
                          {monster.types.map((type) => (
                            <span key={type} className={`${getTypeColor(type)} text-white px-2 py-0.5 rounded text-xs`}>
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>HP</span>
                          <span>
                            {monster.currentHp}/{monster.maxHp}
                          </span>
                        </div>
                        <Progress value={(monster.currentHp / monster.maxHp) * 100} className="h-2" />
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">ATK</span>
                          <p className="font-bold">{monster.stats.attack}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">DEF</span>
                          <p className="font-bold">{monster.stats.defense}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">SPD</span>
                          <p className="font-bold">{monster.stats.speed}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {party.length < 6 &&
                Array.from({ length: 6 - party.length }).map((_, i) => (
                  <Card key={`empty-${i}`} className="p-4 border-dashed">
                    <div className="h-20 flex items-center justify-center text-muted-foreground text-sm">
                      Empty Slot
                    </div>
                  </Card>
                ))}
            </div>
          </Card>
        </div>
      </div>

      {selectedMonster && (
        <Dialog open={!!selectedMonster} onOpenChange={() => setSelectedMonster(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedMonster.name}</DialogTitle>
            </DialogHeader>
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="stats">Stats</TabsTrigger>
                <TabsTrigger value="moves">Moves</TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="space-y-4">
                <div className="flex gap-4">
                  <div className="pixel-art w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
                    <img
                      src={selectedMonster.sprite || "/placeholder.svg"}
                      alt={selectedMonster.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <h3 className="text-2xl font-bold">{selectedMonster.name}</h3>
                      <p className="text-muted-foreground">Level {selectedMonster.level}</p>
                    </div>
                    <div className="flex gap-2">
                      {selectedMonster.types.map((type) => (
                        <span key={type} className={`${getTypeColor(type)} text-white px-3 py-1 rounded`}>
                          {type}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>HP</span>
                        <span>
                          {selectedMonster.currentHp}/{selectedMonster.maxHp}
                        </span>
                      </div>
                      <Progress value={(selectedMonster.currentHp / selectedMonster.maxHp) * 100} className="h-3" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>EXP</span>
                        <span>{selectedMonster.exp}</span>
                      </div>
                      <Progress
                        value={(selectedMonster.exp / Math.pow(selectedMonster.level, 3)) * 100}
                        className="h-2"
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="stats" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">HP</p>
                      <p className="text-3xl font-bold">{selectedMonster.stats.hp}</p>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Attack</p>
                      <p className="text-3xl font-bold">{selectedMonster.stats.attack}</p>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Defense</p>
                      <p className="text-3xl font-bold">{selectedMonster.stats.defense}</p>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Speed</p>
                      <p className="text-3xl font-bold">{selectedMonster.stats.speed}</p>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="moves" className="space-y-2">
                {selectedMonster.moves.map((move, i) => (
                  <Card key={i} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold">{move.name}</h4>
                          <span className={`${getTypeColor(move.type)} text-white px-2 py-0.5 rounded text-xs`}>
                            {move.type}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{move.description}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-sm">
                          <span className="text-muted-foreground">Power:</span> {move.power}
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Accuracy:</span> {move.accuracy}%
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">PP:</span> {move.pp}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
