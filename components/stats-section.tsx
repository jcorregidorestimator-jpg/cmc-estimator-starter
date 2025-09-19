"use client"

import { TrendingUp, Building, MapPin, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    {
      icon: Building,
      label: "Active Suppliers",
      value: "15,000+",
      description: "Verified suppliers nationwide",
      onClick: () => (window.location.href = "/suppliers"),
    },
    {
      icon: MapPin,
      label: "Coverage",
      value: "50 States",
      description: "Complete US coverage",
    },
    {
      icon: DollarSign,
      label: "Price Updates",
      value: "Daily",
      description: "Real-time market pricing",
    },
    {
      icon: TrendingUp,
      label: "Products",
      value: "1M+",
      description: "Construction materials",
    },
  ]

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className={`text-center ${stat.onClick ? "cursor-pointer hover:shadow-lg transition-shadow" : ""}`}
              onClick={stat.onClick}
            >
              <CardContent className="p-6">
                <stat.icon className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-foreground mb-1">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.description}</div>
                {stat.onClick && <div className="text-xs text-orange-600 mt-2 font-medium">Click to view all →</div>}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
