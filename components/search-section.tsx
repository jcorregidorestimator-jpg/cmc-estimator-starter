"use client"

import { useState } from "react"
import { Search, Filter, MapPin, Calculator, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface SearchResult {
  id: string
  name: string
  price: string
  supplier: string
  location: string
  link: string
  description: string
  taxRate: string
  image?: string
}

export function SearchSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedState, setSelectedState] = useState("")
  const [selectedDivision, setSelectedDivision] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const divisions = [
    "Division 01 - General Requirements",
    "Division 02 - Existing Conditions",
    "Division 03 - Concrete",
    "Division 04 - Masonry",
    "Division 05 - Metals",
    "Division 06 - Wood, Plastics, Composites",
    "Division 07 - Thermal & Moisture Protection",
    "Division 08 - Openings",
    "Division 09 - Finishes",
    "Division 10 - Specialties",
  ]

  const states = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
  ]

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)
    console.log("[v0] Starting real web search for:", searchQuery)

    try {
      const response = await fetch("/api/search-materials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: searchQuery,
          state: selectedState,
          division: selectedDivision,
        }),
      })

      if (!response.ok) {
        throw new Error("Search failed")
      }

      const data = await response.json()
      setSearchResults(data.results || [])
      console.log("[v0] Real search completed with", data.results?.length || 0, "results")
    } catch (error) {
      console.error("[v0] Search error:", error)
      // Fallback to show message if API fails
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const getTaxRate = (state: string): string => {
    const taxRates: { [key: string]: string } = {
      California: "8.25%",
      Texas: "6.25%",
      Florida: "6.0%",
      "New York": "8.0%",
      Illinois: "7.25%",
      Pennsylvania: "6.0%",
      Ohio: "5.75%",
      Georgia: "4.0%",
      "North Carolina": "4.75%",
      Michigan: "6.0%",
    }
    return taxRates[state] || "6.5%"
  }

  return (
    <section className="bg-gradient-to-br from-orange-50 to-slate-50 dark:from-orange-950/20 dark:to-slate-950/20 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Find Construction Materials & Pricing
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Access real-time pricing from thousands of suppliers across all 50 states
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-xl shadow-lg border p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search materials, products, or specifications..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12"
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
              </div>

              <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select Division" />
                </SelectTrigger>
                <SelectContent>
                  {divisions.map((division) => (
                    <SelectItem key={division} value={division}>
                      {division}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="h-12">
                  <MapPin className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                  <Filter className="h-3 w-3 mr-1" />
                  Advanced Filters
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-accent">
                  <Calculator className="h-3 w-3 mr-1" />
                  Tax Calculator
                </Badge>
              </div>

              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700"
                onClick={handleSearch}
                disabled={isSearching || !searchQuery.trim()}
              >
                {isSearching ? "Searching..." : "Search Materials"}
              </Button>
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="mt-8">
              <h3 className="text-2xl font-bold mb-6">Search Results for "{searchQuery}"</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((result) => (
                  <div key={result.id} className="bg-card rounded-lg border p-6 hover:shadow-lg transition-shadow">
                    {result.image && (
                      <div className="mb-4">
                        <img
                          src={result.image || "/placeholder.svg"}
                          alt={result.name}
                          className="w-full h-48 object-cover rounded-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                          }}
                        />
                      </div>
                    )}

                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-lg text-balance">{result.name}</h4>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        {result.price}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3">{result.description}</p>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Supplier:</span>
                        <span className="font-medium">{result.supplier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span>{result.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax Rate:</span>
                        <span className="text-orange-600 font-medium">{result.taxRate}</span>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-4 bg-transparent"
                      onClick={() => window.open(result.link, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Product
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
