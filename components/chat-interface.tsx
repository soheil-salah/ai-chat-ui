"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, User, Bot, Sparkles, Code, FileText, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"
import ReactMarkdown from "react-markdown"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

interface Chat {
  id: string
  title: string
  messages: Message[]
  lastMessage?: string
  updatedAt: Date
}

interface ChatInterfaceProps {
  chat?: Chat
  className?: string
}

const examplePrompts = [
  {
    title: "Explain a concept",
    description: "Help me understand quantum computing",
    icon: Lightbulb,
  },
  {
    title: "Write code",
    description: "Create a React component for a todo list",
    icon: Code,
  },
  {
    title: "Analyze data",
    description: "Help me interpret this dataset",
    icon: FileText,
  },
  {
    title: "Creative writing",
    description: "Write a short story about space exploration",
    icon: Sparkles,
  },
]

export function ChatInterface({ chat, className }: ChatInterfaceProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  if (!chat || chat.messages.length === 0) {
    return (
      <div className={cn("flex flex-col items-center justify-center p-8", className)}>
        <div className="text-center max-w-2xl">
          <div className="mb-8">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold mb-2">AI Assistant</h1>
            <p className="text-muted-foreground text-lg">
              How can I help you today? Choose an example below or start typing your own question.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            {examplePrompts.map((prompt, index) => {
              const Icon = prompt.icon
              return (
                <Card key={index} className="p-4 hover:bg-card/80 cursor-pointer transition-colors border-border/50">
                  <div className="flex items-start space-x-3">
                    <Icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div className="text-left">
                      <h3 className="font-medium text-sm mb-1">{prompt.title}</h3>
                      <p className="text-xs text-muted-foreground">{prompt.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <ScrollArea className={cn("chat-scrollbar", className)}>
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {chat.messages.map((message) => (
          <div key={message.id} className={cn("flex gap-4", message.role === "user" ? "justify-end" : "justify-start")}>
            {message.role === "assistant" && (
              <Avatar className="w-8 h-8 bg-primary">
                <AvatarFallback>
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </AvatarFallback>
              </Avatar>
            )}

            <div
              className={cn(
                "max-w-[80%] rounded-lg p-4",
                message.role === "user" ? "bg-primary text-primary-foreground ml-12" : "bg-card text-card-foreground",
              )}
            >
              {message.role === "assistant" ? (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown
                    components={{
                      code({ node, inline, className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || "")
                        const language = match ? match[1] : ""

                        return !inline && match ? (
                          <div className="relative">
                            <pre className="bg-muted rounded-md p-4 overflow-x-auto text-sm">
                              <code className={cn("text-muted-foreground", className)} {...props}>
                                {String(children).replace(/\n$/, "")}
                              </code>
                            </pre>
                            <div className="absolute top-2 right-2 flex items-center gap-2">
                              {language && (
                                <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded">
                                  {language}
                                </span>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0"
                                onClick={() => copyToClipboard(String(children))}
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <code className={cn("bg-muted px-1 py-0.5 rounded text-sm", className)} {...props}>
                            {children}
                          </code>
                        )
                      },
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm">{message.content}</p>
              )}

              <div
                className={cn(
                  "text-xs mt-2 opacity-60",
                  message.role === "user" ? "text-primary-foreground" : "text-muted-foreground",
                )}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>

            {message.role === "user" && (
              <Avatar className="w-8 h-8 bg-secondary">
                <AvatarFallback>
                  <User className="h-4 w-4 text-secondary-foreground" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
