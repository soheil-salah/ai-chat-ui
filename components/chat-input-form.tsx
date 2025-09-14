"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

interface ChatInputFormProps {
  onSendMessage: (message: string) => void
  disabled?: boolean
}

export function ChatInputForm({ onSendMessage, disabled = false }: ChatInputFormProps) {
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim() || disabled || isLoading) return

    const messageToSend = message.trim()
    setMessage("")
    setIsLoading(true)

    try {
      onSendMessage(messageToSend)
    } finally {
      setTimeout(() => setIsLoading(false), 1000)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [message])

  const canSend = message.trim().length > 0 && !disabled && !isLoading

  return (
    <div className="border-t border-border bg-background p-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your AI agent anything..."
              className="min-h-[44px] max-h-32 resize-none pr-12 bg-input border-input text-foreground placeholder:text-muted-foreground"
              disabled={disabled || isLoading}
            />
          </div>
          <Button
            type="submit"
            size="icon"
            disabled={!canSend}
            className="h-11 w-11 bg-primary hover:bg-primary/90 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
