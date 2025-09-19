"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, AlertCircle, Star } from "lucide-react"

interface LearningInsight {
  type: "trend" | "recommendation" | "alert" | "preference"
  title: string
  description: string
  confidence: number
  actionable: boolean
}

export function LearningDashboard() {
  const [insights, setInsights] = useState<LearningInsight[]>([])
  const [userPreferences, setUserPreferences] = useState<string[]>([])

  useEffect(() => {
    loadLearningInsights()
    loadUserPreferences()
  }, [])

  const loadLearningInsights = async () => {
    const mockInsights: LearningInsight[] = [
      {
        type: "trend",
        title: "Lumber Prices Trending Down",
        description: "Based on your recent searches, lumber prices have decreased 8% this month",
        confidence: 92,
        actionable: true,
      },
      {
        type: "recommendation",
        title: "Bulk Purchase Opportunity",
        description: "You frequently search for tiles - consider bulk pricing for 15% savings",
        confidence: 87,
        actionable: true,
      },
      {
        type: "alert",
        title: "Supply Chain Alert",
        description: "Concrete supplies may be limited next month due to seasonal demand",
        confidence: 78,
        actionable: true,
      },
      {
        type: "preference",
        title: "Quality Preference Detected",
        description: "You tend to prefer premium-grade materials over economy options",
        confidence: 95,
        actionable: false,
      },
    ]

    setInsights(mockInsights)
  }

  const loadUserPreferences = async () => {
    setUserPreferences([
      "Premium Quality Materials",
      "Bulk Purchasing",
      "Sustainable Options",
      "Local Suppliers Preferred",
      "Price-Conscious Decisions",
    ])
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "trend":
        return <TrendingUp className="h-4 w-4" />
      case "recommendation":
        return <Star className="h-4 w-4" />
      case "alert":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <TrendingDown className="h-4 w-4" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "trend":
        return "text-green-600"
      case "recommendation":
        return "text-blue-600"
      case "alert":
        return "text-orange-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-orange-600" />
            AI Learning Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.map((insight, index) => (
            <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
              <div className={`mt-1 ${getInsightColor(insight.type)}`}>{getInsightIcon(insight.type)}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">{insight.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {insight.confidence}% confidence
                  </Badge>
                  {insight.actionable && <Badge className="text-xs bg-orange-100 text-orange-800">Actionable</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Learned Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {userPreferences.map((preference, index) => (
              <Badge key={index} variant="secondary" className="text-sm">
                {preference}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
