"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import type { Monster } from "@/lib/game-data"
import type { GymLeader } from "@/lib/gym-data"
import { createMonster } from "@/lib/game-data"
import { calculateDamage, calculateTypeEffectiveness, checkAccuracy, getEffectivenessMessage } from "@/lib/battle-logic"

interface GymBattleProps {
  playerParty: Monster[]
  gymLeader: GymLeader
  onBattleEnd: (won: boolean, updatedParty: Monster[], earnedBadge?: string) => void
}

export function GymBattle({ playerParty, gymLeader, onBattleEnd }: GymBattleProps) {
  const [playerMon, setPlayerMon] = useState<Monster>({ ...playerParty[0] })
  const [playerPartyState, setPlayerPartyState] = useState<Monster[]>([...playerParty])
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)

  const [gymTeam, setGymTeam] = useState<Monster[]>(
    gymLeader.team.map((monsterId, i) => createMonster(monsterId, gymLeader.levels[i])),
  )
  const [currentGymIndex, setCurrentGymIndex] = useState(0)
  const [enemyMon, setEnemyMon] = useState<Monster>(gymTeam[0])

  const [battleLog, setBattleLog] = useState<string[]>([`${gymLeader.name} challenges you!`])
  const [isPlayerTurn, setIsPlayerTurn] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const [battlePhase, setBattlePhase] = useState<"battle" | "victory" | "defeat">("battle")

  const addLog = (message: string) => {
    setBattleLog((prev) => [...prev.slice(-4), message])
  }

  const executeMove = (attacker: Monster, defender: Monster, moveIndex: number, isPlayer: boolean) => {
    setIsAnimating(true)
    const move = attacker.moves[moveIndex]

    setTimeout(() => {
      addLog(`${attacker.name} used ${move.name}!`)

      setTimeout(() => {
        if (!checkAccuracy(move)) {
          addLog("The attack missed!")
          setIsAnimating(false)
          setIsPlayerTurn(!isPlayer)
          return
        }

        const damage = calculateDamage(attacker, defender, move)
        const effectiveness = calculateTypeEffectiveness(move.type, defender.types)
        const effectivenessMsg = getEffectivenessMessage(effectiveness)

        const newHp = Math.max(0, defender.currentHp - damage)

        if (isPlayer) {
          setEnemyMon((prev) => ({ ...prev, currentHp: newHp }))
          const updatedGymTeam = [...gymTeam]
          updatedGymTeam[currentGymIndex] = { ...updatedGymTeam[currentGymIndex], currentHp: newHp }
          setGymTeam(updatedGymTeam)
        } else {
          setPlayerMon((prev) => ({ ...prev, currentHp: newHp }))
          const updatedParty = [...playerPartyState]
          updatedParty[currentPlayerIndex] = { ...updatedParty[currentPlayerIndex], currentHp: newHp }
          setPlayerPartyState(updatedParty)
        }

        addLog(`It dealt ${damage} damage!`)
        if (effectivenessMsg) {
          setTimeout(() => addLog(effectivenessMsg), 500)
        }

        setTimeout(
          () => {
            if (newHp <= 0) {
              addLog(`${defender.name} fainted!`)
              setTimeout(() => {
                if (isPlayer) {
                  // Enemy fainted
                  if (currentGymIndex < gymTeam.length - 1) {
                    setCurrentGymIndex(currentGymIndex + 1)
                    setEnemyMon(gymTeam[currentGymIndex + 1])
                    addLog(`${gymLeader.name} sent out ${gymTeam[currentGymIndex + 1].name}!`)
                    setIsAnimating(false)
                  } else {
                    // Player won
                    setBattlePhase("victory")
                  }
                } else {
                  // Player's monster fainted
                  const nextAlive = playerPartyState.findIndex((m, i) => i > currentPlayerIndex && m.currentHp > 0)
                  if (nextAlive !== -1) {
                    setCurrentPlayerIndex(nextAlive)
                    setPlayerMon(playerPartyState[nextAlive])
                    addLog(`Go, ${playerPartyState[nextAlive].name}!`)
                    setIsAnimating(false)
                  } else {
                    // Player lost
                    setBattlePhase("defeat")
                  }
                }
              }, 1500)
            } else {
              setIsAnimating(false)
              setIsPlayerTurn(!isPlayer)
            }
          },
          effectivenessMsg ? 1000 : 500,
        )
      }, 800)
    }, 500)
  }

  useEffect(() => {
    if (!isPlayerTurn && !isAnimating && battlePhase === "battle") {
      const randomMove = Math.floor(Math.random() * enemyMon.moves.length)
      setTimeout(() => {
        executeMove(enemyMon, playerMon, randomMove, false)
      }, 1000)
    }
  }, [isPlayerTurn, isAnimating, battlePhase])

  useEffect(() => {
    if (battlePhase === "victory") {
      setTimeout(() => {
        onBattleEnd(true, playerPartyState, gymLeader.badge)
      }, 2000)
    } else if (battlePhase === "defeat") {
      setTimeout(() => {
        onBattleEnd(false, playerPartyState)
      }, 2000)
    }
  }, [battlePhase])

  const handleMoveSelect = (moveIndex: number) => {
    if (!isPlayerTurn || isAnimating) return
    executeMove(playerMon, enemyMon, moveIndex, true)
  }

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      fire: "bg-[oklch(0.62_0.2_35)]",
      water: "bg-[oklch(0.58_0.16_235)]",
      grass: "bg-[oklch(0.62_0.15_140)]",
      electric: "bg-[oklch(0.8_0.15_90)]",
      psychic: "bg-[oklch(0.65_0.18_320)]",
      normal: "bg-[oklch(0.75_0.02_80)]",
    }
    return colors[type] || "bg-muted"
  }

  if (battlePhase === "victory") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-secondary/20 to-background">
        <Card className="p-8 max-w-md text-center space-y-4">
          <h2 className="text-2xl font-bold text-primary">Victory!</h2>
          <p className="text-sm leading-relaxed">{gymLeader.dialogue.defeat[0]}</p>
          <p className="text-sm leading-relaxed">{gymLeader.dialogue.defeat[1]}</p>
          <div className="pixel-art w-24 h-24 bg-muted rounded-lg flex items-center justify-center mx-auto">
            <img src="/generic-badge.png" alt="Badge" className="w-full h-full object-contain" />
          </div>
        </Card>
      </div>
    )
  }

  if (battlePhase === "defeat") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-destructive/20 to-background">
        <Card className="p-8 max-w-md text-center space-y-4">
          <h2 className="text-2xl font-bold text-destructive">Defeat</h2>
          <p className="text-sm leading-relaxed">{gymLeader.dialogue.victory[0]}</p>
          <p className="text-sm leading-relaxed">{gymLeader.dialogue.victory[1]}</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-accent/20 to-background">
      <div className="w-full max-w-4xl space-y-4">
        {/* Gym Leader Info */}
        <Card className="p-4 bg-accent/10">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">{gymLeader.name}</h3>
              <p className="text-xs text-muted-foreground">{gymLeader.title}</p>
            </div>
            <div className="text-xs text-muted-foreground">
              {currentGymIndex + 1}/{gymTeam.length}
            </div>
          </div>
        </Card>

        {/* Enemy Monster */}
        <div className="flex justify-end">
          <Card className="p-4 w-80">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">{enemyMon.name}</h3>
                  <p className="text-xs text-muted-foreground">Lv. {enemyMon.level}</p>
                </div>
                <div className="flex gap-1">
                  {enemyMon.types.map((type) => (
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
                    {enemyMon.currentHp}/{enemyMon.maxHp}
                  </span>
                </div>
                <Progress value={(enemyMon.currentHp / enemyMon.maxHp) * 100} className="h-2" />
              </div>
            </div>
          </Card>
        </div>

        {/* Battle Arena */}
        <div className="grid grid-cols-2 gap-8 py-8">
          <div className="flex items-end justify-start">
            <div className="pixel-art w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
              <img
                src={playerMon.sprite || "/placeholder.svg"}
                alt={playerMon.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div className="flex items-start justify-end">
            <div className="pixel-art w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
              <img
                src={enemyMon.sprite || "/placeholder.svg"}
                alt={enemyMon.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Player Monster */}
        <div className="flex justify-start">
          <Card className="p-4 w-80">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">{playerMon.name}</h3>
                  <p className="text-xs text-muted-foreground">Lv. {playerMon.level}</p>
                </div>
                <div className="flex gap-1">
                  {playerMon.types.map((type) => (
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
                    {playerMon.currentHp}/{playerMon.maxHp}
                  </span>
                </div>
                <Progress value={(playerMon.currentHp / playerMon.maxHp) * 100} className="h-2" />
              </div>
            </div>
          </Card>
        </div>

        {/* Battle Log and Actions */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="min-h-20 space-y-1">
              {battleLog.map((log, i) => (
                <p key={i} className="text-sm leading-relaxed">
                  {log}
                </p>
              ))}
            </div>

            {isPlayerTurn && !isAnimating && (
              <div className="grid grid-cols-2 gap-2">
                {playerMon.moves.map((move, i) => (
                  <Button
                    key={i}
                    onClick={() => handleMoveSelect(i)}
                    variant="outline"
                    className="h-auto flex flex-col items-start p-3"
                    disabled={isAnimating}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold text-sm">{move.name}</span>
                      <span className={`${getTypeColor(move.type)} text-white px-2 py-0.5 rounded text-xs`}>
                        {move.type}
                      </span>
                    </div>
                    <div className="flex justify-between w-full text-xs text-muted-foreground mt-1">
                      <span>PWR: {move.power}</span>
                      <span>PP: {move.pp}</span>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {!isPlayerTurn && !isAnimating && (
              <div className="text-center text-sm text-muted-foreground">Enemy is choosing a move...</div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
