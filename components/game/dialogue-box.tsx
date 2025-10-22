"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface DialogueBoxProps {
  text: string
  onNext: () => void
  hasMore: boolean
}

export function DialogueBox({ text, onNext, hasMore }: DialogueBoxProps) {
  return (
    <Card className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl p-6 bg-card border-2 border-primary">
      <div className="space-y-4">
        <p className="text-sm leading-relaxed">{text}</p>
        <div className="flex justify-end">
          <Button onClick={onNext} size="sm" variant="secondary">
            {hasMore ? "Next ▶" : "Close"}
          </Button>
        </div>
      </div>
    </Card>
  )
}
