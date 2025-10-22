"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { items, applyItem } from "@/lib/items"
import type { Item } from "@/lib/items"
import type { Monster } from "@/lib/game-data"
import { X, Package } from "lucide-react"

interface InventoryMenuProps {
  inventory: { itemId: string; quantity: number }[]
  party: Monster[]
  onClose: () => void
  onUseItem: (itemId: string, monsterIndex: number) => void
  onUpdateInventory: (inventory: { itemId: string; quantity: number }[]) => void
}

export function InventoryMenu({ inventory, party, onClose, onUseItem, onUpdateInventory }: InventoryMenuProps) {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [selectingMonster, setSelectingMonster] = useState(false)

  const getCategoryItems = (category: string) => {
    return inventory
      .map((inv) => ({ ...items[inv.itemId], quantity: inv.quantity }))
      .filter((item) => item.category === category)
  }

  const handleItemClick = (item: Item) => {
    setSelectedItem(item)
  }

  const handleUseItem = () => {
    if (!selectedItem) return
    if (selectedItem.category === "healing") {
      setSelectingMonster(true)
    }
  }

  const handleMonsterSelect = (monsterIndex: number) => {
    if (!selectedItem) return

    const monster = party[monsterIndex]
    const result = applyItem(selectedItem.id, monster)

    if (result.success) {
      onUseItem(selectedItem.id, monsterIndex)

      // Update inventory
      const newInventory = inventory
        .map((inv) => {
          if (inv.itemId === selectedItem.id) {
            return { ...inv, quantity: inv.quantity - 1 }
          }
          return inv
        })
        .filter((inv) => inv.quantity > 0)

      onUpdateInventory(newInventory)
    }

    setSelectingMonster(false)
    setSelectedItem(null)
  }

  const getItemsByCategory = (category: string) => {
    return inventory.filter((inv) => items[inv.itemId]?.category === category)
  }

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="min-h-screen flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                <h2 className="text-xl font-bold">Inventory</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <Tabs defaultValue="healing" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="healing">Healing</TabsTrigger>
                <TabsTrigger value="capture">Capture</TabsTrigger>
                <TabsTrigger value="battle">Battle</TabsTrigger>
                <TabsTrigger value="key">Key Items</TabsTrigger>
              </TabsList>

              <TabsContent value="healing" className="space-y-2">
                {getItemsByCategory("healing").length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No healing items</div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {getItemsByCategory("healing").map((inv) => {
                      const item = items[inv.itemId]
                      return (
                        <Card
                          key={inv.itemId}
                          className="p-4 cursor-pointer hover:border-primary transition-colors"
                          onClick={() => handleItemClick(item)}
                        >
                          <div className="flex items-center gap-3">
                            <div className="pixel-art w-12 h-12 bg-muted rounded flex items-center justify-center flex-shrink-0">
                              <img
                                src={item.sprite || "/placeholder.svg"}
                                alt={item.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-sm truncate">{item.name}</h4>
                              <p className="text-xs text-muted-foreground">x{inv.quantity}</p>
                            </div>
                          </div>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="capture" className="space-y-2">
                {getItemsByCategory("capture").length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No capture items</div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {getItemsByCategory("capture").map((inv) => {
                      const item = items[inv.itemId]
                      return (
                        <Card
                          key={inv.itemId}
                          className="p-4 cursor-pointer hover:border-primary transition-colors"
                          onClick={() => handleItemClick(item)}
                        >
                          <div className="flex items-center gap-3">
                            <div className="pixel-art w-12 h-12 bg-muted rounded flex items-center justify-center flex-shrink-0">
                              <img
                                src={item.sprite || "/placeholder.svg"}
                                alt={item.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-sm truncate">{item.name}</h4>
                              <p className="text-xs text-muted-foreground">x{inv.quantity}</p>
                            </div>
                          </div>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="battle" className="space-y-2">
                <div className="text-center py-8 text-muted-foreground">No battle items</div>
              </TabsContent>

              <TabsContent value="key" className="space-y-2">
                <div className="text-center py-8 text-muted-foreground">No key items</div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>

      {selectedItem && !selectingMonster && (
        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedItem.name}</DialogTitle>
              <DialogDescription>{selectedItem.description}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="pixel-art w-24 h-24 bg-muted rounded-lg flex items-center justify-center mx-auto">
                <img
                  src={selectedItem.sprite || "/placeholder.svg"}
                  alt={selectedItem.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-muted-foreground">Category:</span> {selectedItem.category}
                </p>
                <p>
                  <span className="text-muted-foreground">Price:</span> ${selectedItem.price}
                </p>
              </div>
              <Button onClick={handleUseItem} className="w-full">
                Use Item
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {selectingMonster && (
        <Dialog open={selectingMonster} onOpenChange={() => setSelectingMonster(false)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Select a Monster</DialogTitle>
              <DialogDescription>Choose which monster to use {selectedItem?.name} on</DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              {party.map((monster, index) => (
                <Card
                  key={index}
                  className="p-3 cursor-pointer hover:border-primary transition-colors"
                  onClick={() => handleMonsterSelect(index)}
                >
                  <div className="flex items-center gap-3">
                    <div className="pixel-art w-12 h-12 bg-muted rounded flex items-center justify-center">
                      <img
                        src={monster.sprite || "/placeholder.svg"}
                        alt={monster.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{monster.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        HP: {monster.currentHp}/{monster.maxHp}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
