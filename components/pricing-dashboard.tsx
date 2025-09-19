"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, DollarSign, Package, Search } from "lucide-react"

interface MaterialPrice {
  id: string
  name: string
  category: string
  unit: string
  currentPrice: number
  previousPrice: number
  trend: "up" | "down" | "stable"
  suppliers: {
    name: string
    price: number
    rating: number
    location: string
  }[]
  lastUpdated: string
}

const samplePrices: MaterialPrice[] = [
  {
    id: "1",
    name: "2x4 Lumber (8ft)",
    category: "Lumber",
    unit: "per piece",
    currentPrice: 4.25,
    previousPrice: 4.5,
    trend: "down",
    suppliers: [
      { name: "Builders FirstSource", price: 4.15, rating: 4.5, location: "Dallas, TX" },
      { name: "Mobile Lumber", price: 4.25, rating: 4.3, location: "Mobile, AL" },
      { name: "Landon Lumber", price: 4.35, rating: 4.1, location: "Madison, WI" },
    ],
    lastUpdated: "2024-01-15",
  },
  {
    id: "2",
    name: "Ready-Mix Concrete",
    category: "Concrete",
    unit: "per cubic yard",
    currentPrice: 125.0,
    previousPrice: 120.0,
    trend: "up",
    suppliers: [
      { name: "Hanson Aggregates", price: 122.0, rating: 4.4, location: "Irving, TX" },
      { name: "Vulcan Materials", price: 125.0, rating: 4.5, location: "Birmingham, AL" },
      { name: "Local Concrete Co.", price: 128.0, rating: 4.2, location: "Phoenix, AZ" },
    ],
    lastUpdated: "2024-01-15",
  },
  {
    id: "3",
    name: 'Drywall 1/2" 4x8',
    category: "Drywall",
    unit: "per sheet",
    currentPrice: 12.5,
    previousPrice: 12.5,
    trend: "stable",
    suppliers: [
      { name: "GMS Inc.", price: 12.25, rating: 4.6, location: "Tucker, GA" },
      { name: "Core Building Materials", price: 12.5, rating: 4.2, location: "Vestal, NY" },
      { name: "Drywall Supply Co.", price: 12.75, rating: 4.0, location: "Denver, CO" },
    ],
    lastUpdated: "2024-01-15",
  },
  {
    id: "4",
    name: "Fiberglass Insulation R-13",
    category: "Insulation",
    unit: "per sq ft",
    currentPrice: 0.85,
    previousPrice: 0.9,
    trend: "down",
    suppliers: [
      { name: "BMD USA", price: 0.82, rating: 4.7, location: "Galt, CA" },
      { name: "Insulation Depot", price: 0.85, rating: 4.3, location: "Atlanta, GA" },
      { name: "Energy Solutions", price: 0.88, rating: 4.1, location: "Seattle, WA" },
    ],
    lastUpdated: "2024-01-15",
  },
]

export function PricingDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  const categories = ["all", ...Array.from(new Set(samplePrices.map((p) => p.category)))]

  const filteredPrices = samplePrices
    .filter((price) => {
      if (selectedCategory !== "all" && price.category !== selectedCategory) return false
      if (searchQuery && !price.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "price":
          return a.currentPrice - b.currentPrice
        case "category":
          return a.category.localeCompare(b.category)
        default:
          return 0
      }
    })

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-red-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-green-500" />
      default:
        return <div className="h-4 w-4" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-red-500"
      case "down":
        return "text-green-500"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-balance">Material Pricing Dashboard</h2>
        <p className="text-muted-foreground">
          Real-time pricing from 15,000+ verified suppliers across the United States
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search materials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.slice(1).map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="category">Category</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Price Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPrices.map((material) => (
          <Card key={material.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg text-balance">{material.name}</CardTitle>
                  <Badge variant="outline" className="mt-1">
                    {material.category}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="text-2xl font-bold">{material.currentPrice.toFixed(2)}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">{material.unit}</div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Price Trend */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getTrendIcon(material.trend)}
                  <span className={`text-sm font-medium ${getTrendColor(material.trend)}`}>
                    {material.trend === "up" && "+"}
                    {material.trend === "down" && "-"}
                    {material.trend !== "stable" &&
                      `$${Math.abs(material.currentPrice - material.previousPrice).toFixed(2)}`}
                    {material.trend === "stable" && "No change"}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">Updated {material.lastUpdated}</span>
              </div>

              {/* Supplier Comparison */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Top Suppliers
                </h4>
                <div className="space-y-2">
                  {material.suppliers.slice(0, 3).map((supplier, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <div>
                        <div className="font-medium text-sm">{supplier.name}</div>
                        <div className="text-xs text-muted-foreground">{supplier.location}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${supplier.price.toFixed(2)}</div>
                        <div className="text-xs text-muted-foreground">⭐ {supplier.rating}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-transparent" variant="outline">
                View All Suppliers
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPrices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No materials found matching your criteria.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  )
}
