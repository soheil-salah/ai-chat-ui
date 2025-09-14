"use client"

import { useState } from "react"
import { ChatSidebar } from "@/components/chat-sidebar"
import { ChatInterface } from "@/components/chat-interface"
import { ChatInputForm } from "@/components/chat-input-form"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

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

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [chats, setChats] = useState<Chat[]>([
    {
      id: "1",
      title: "Getting Started with AI",
      messages: [
        {
          id: "1",
          content: "Hello! How can I help you today?",
          role: "assistant",
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
        },
      ],
      lastMessage: "Hello! How can I help you today?",
      updatedAt: new Date(Date.now() - 1000 * 60 * 30),
    },
    {
      id: "2",
      title: "Code Review Help",
      messages: [],
      lastMessage: "Can you help me review this React component?",
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
  ])

  const currentChat = chats.find((chat) => chat.id === activeChat)

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
      updatedAt: new Date(),
    }
    setChats([newChat, ...chats])
    setActiveChat(newChat.id)
    setSidebarOpen(false)
  }

  const handleSendMessage = (content: string) => {
    if (!activeChat) {
      handleNewChat()
      return
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date(),
    }

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChat
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: content,
              updatedAt: new Date(),
              title: chat.title === "New Chat" ? content.slice(0, 30) + "..." : chat.title,
            }
          : chat,
      ),
    )

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content:
          "I understand your question. Let me help you with that. This is a simulated response from the AI assistant.",
        role: "assistant",
        timestamp: new Date(),
      }

      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === activeChat
            ? {
                ...chat,
                messages: [...chat.messages, aiResponse],
                lastMessage: aiResponse.content,
                updatedAt: new Date(),
              }
            : chat,
        ),
      )
    }, 1000)
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-sidebar text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <ChatSidebar
        chats={chats}
        activeChat={activeChat}
        onChatSelect={setActiveChat}
        onNewChat={handleNewChat}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main chat area */}
      <div className="flex-1 flex flex-col lg:ml-0">
        <ChatInterface chat={currentChat} className="flex-1" />
        <ChatInputForm onSendMessage={handleSendMessage} disabled={false} />
      </div>
    </div>
  )
}
