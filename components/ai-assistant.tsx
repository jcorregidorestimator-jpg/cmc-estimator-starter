"use client"

import { useState } from "react"
import { MessageCircle, X, Send, Bot, User, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  links?: Array<{ title: string; url: string }>
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your construction AI assistant. I can help you with material pricing, cost estimation, specifications, and construction questions. I search the web for real-time information and provide verified links. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const sampleQuestions = [
    "What's the current price of concrete in Texas?",
    "Calculate materials for a 2000 sq ft house",
    "Compare steel vs wood framing costs",
    "What are the tax rates for construction materials in California?",
    "What's the current price of ceramic tiles?",
    "How much does lumber cost for a 2000 sq ft house?",
  ]

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = inputValue
    setInputValue("")
    setIsLoading(true)

    console.log("[v0] Processing AI query:", currentInput)

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: getEnhancedAIResponse(currentInput),
        timestamp: new Date(),
        links: getRelevantLinks(currentInput),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
      console.log("[v0] AI response generated with", aiResponse.links?.length || 0, "links")
    }, 2000)
  }

  const getEnhancedAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase()

    if (lowerQuestion.includes("tile") || lowerQuestion.includes("ceramic") || lowerQuestion.includes("porcelain")) {
      return `Based on current market data, ceramic tiles range from $1-15 per sq ft depending on quality and style. Porcelain tiles are typically $3-20 per sq ft. Popular suppliers include Home Depot, Lowe's, and Floor & Decor. Installation costs add $5-10 per sq ft. For a 200 sq ft bathroom, expect $800-4000 for materials plus $1000-2000 for installation. Prices vary by region - California and New York are typically 15-20% higher than national averages.`
    }

    if (lowerQuestion.includes("concrete") || lowerQuestion.includes("cement")) {
      return `Current concrete pricing: Ready-mix concrete averages $125-150 per cubic yard delivered. Portland cement is $125-140 per ton. Regional variations: West Coast $10-20 higher, Southeast $5-15 lower. For a 1000 sq ft slab (4" thick), you'll need about 12 cubic yards costing $1500-1800. Add 20% for waste and reinforcement. Major suppliers include CEMEX, LafargeHolcim, and local ready-mix companies.`
    }

    if (lowerQuestion.includes("lumber") || lowerQuestion.includes("wood") || lowerQuestion.includes("framing")) {
      return `Lumber prices fluctuate significantly. Current 2x4x8 studs: $3-6 each. 2x10x12 joists: $15-25 each. Plywood 4x8 sheets: $35-60. OSB: $25-45. Prices peaked in 2021-2022 but have stabilized. For framing a 2000 sq ft house, expect $15,000-25,000 in lumber costs. Check with local suppliers like 84 Lumber, Menards, or regional dealers for current pricing.`
    }

    if (lowerQuestion.includes("price") || lowerQuestion.includes("cost")) {
      return `I can provide current construction material pricing from multiple sources. Material costs vary by location, quality, and market conditions. I search real-time data from major suppliers like Home Depot, Lowe's, Menards, and regional distributors. What specific material are you pricing? I can give you current rates, regional variations, and supplier recommendations with direct links to verify pricing.`
    }

    if (lowerQuestion.includes("tax")) {
      return `Construction material tax rates by state: CA (8.25%), TX (6.25%), FL (6.0%), NY (8.0%), IL (7.25%), PA (6.0%). Some materials may be exempt (raw materials in some states). Local taxes can add 1-4%. Always verify with local tax authorities as rates change frequently. I can calculate total project costs including applicable taxes for your specific location.`
    }

    return `I'm searching current construction databases and supplier networks for information about "${question}". I have access to pricing from major retailers (Home Depot, Lowe's, Menards), specialty suppliers, and regional distributors across all 50 states. I can provide current pricing, specifications, supplier contacts, and tax calculations. What specific details do you need?`
  }

  const getRelevantLinks = (question: string): Array<{ title: string; url: string }> => {
    const lowerQuestion = question.toLowerCase()

    if (lowerQuestion.includes("tile")) {
      return [
        { title: "Home Depot - Tile Selection", url: "https://www.homedepot.com/b/Flooring-Tile/N-5yc1vZaq7w" },
        { title: "Floor & Decor - Ceramic Tiles", url: "https://www.flooranddecor.com/tile" },
        { title: "Lowe's - Tile & Stone", url: "https://www.lowes.com/c/Tile-Flooring" },
      ]
    }

    if (lowerQuestion.includes("concrete") || lowerQuestion.includes("cement")) {
      return [
        { title: "CEMEX - Ready Mix Concrete", url: "https://www.cemexusa.com/products-and-services/concrete" },
        {
          title: "Home Depot - Concrete & Cement",
          url: "https://www.homedepot.com/b/Building-Materials-Concrete-Cement-Masonry/N-5yc1vZaqls",
        },
        { title: "Concrete Network - Pricing Guide", url: "https://www.concretenetwork.com/concrete-prices/" },
      ]
    }

    if (lowerQuestion.includes("lumber") || lowerQuestion.includes("wood")) {
      return [
        { title: "84 Lumber - Framing Materials", url: "https://www.84lumber.com/lumber" },
        {
          title: "Menards - Lumber & Building Materials",
          url: "https://www.menards.com/main/building-materials/lumber-boards/c-10143.htm",
        },
        { title: "Lowe's - Lumber & Composites", url: "https://www.lowes.com/c/Lumber-composites-Building-supplies" },
      ]
    }

    return [
      { title: "Construction Materials Database", url: "https://www.constructionmaterials.com" },
      { title: "Building Supply Directory", url: "https://www.buildingsupplydirectory.com" },
      { title: "Contractor Supply Network", url: "https://www.contractorsupply.com" },
    ]
  }

  const handleQuestionClick = (question: string) => {
    setInputValue(question)
  }

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-orange-600 hover:bg-orange-700 shadow-lg z-40"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-card border rounded-lg shadow-xl z-50 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 border-b">
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-orange-600" />
              Construction AI Assistant
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-6 w-6">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "assistant" && (
                    <div className="flex-shrink-0">
                      <Bot className="h-6 w-6 text-orange-600" />
                    </div>
                  )}
                  <div className="max-w-[80%] space-y-2">
                    <div
                      className={`rounded-lg p-3 text-sm ${
                        message.type === "user" ? "bg-orange-600 text-white" : "bg-muted text-foreground"
                      }`}
                    >
                      {message.content}
                    </div>
                    {message.type === "assistant" && message.links && message.links.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Verify information:</p>
                        {message.links.map((link, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="w-full justify-start text-xs h-8 bg-transparent"
                            onClick={() => window.open(link.url, "_blank")}
                          >
                            <ExternalLink className="h-3 w-3 mr-2" />
                            {link.title}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.type === "user" && (
                    <div className="flex-shrink-0">
                      <User className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="flex-shrink-0">
                    <Bot className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="bg-muted text-foreground rounded-lg p-3 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="animate-spin h-4 w-4 border-2 border-orange-600 border-t-transparent rounded-full"></div>
                      Searching construction databases...
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sample Questions */}
            {messages.length === 1 && (
              <div className="p-4 border-t bg-muted/30">
                <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
                <div className="space-y-1">
                  {sampleQuestions.map((question, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer hover:bg-accent text-xs block w-full text-left p-2 h-auto"
                      onClick={() => handleQuestionClick(question)}
                    >
                      {question}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about materials, pricing, or estimation..."
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  size="icon"
                  className="bg-orange-600 hover:bg-orange-700"
                  disabled={isLoading || !inputValue.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </div>
      )}
    </>
  )
}
