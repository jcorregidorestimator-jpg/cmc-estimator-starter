"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Building2, Phone, Globe, Star, Filter, Search, Truck, Award } from "lucide-react"

interface Supplier {
  id: string
  name: string
  type: "National" | "Regional" | "Local"
  divisions: string[]
  location: {
    city: string
    state: string
    region: string
  }
  contact: {
    phone?: string
    website?: string
    email?: string
  }
  rating: number
  reviewCount: number
  specialties: string[]
  services: string[]
  certifications: string[]
  description: string
  logo?: string
  verified: boolean
  deliveryRadius: number
  minimumOrder?: number
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDivision, setSelectedDivision] = useState("All Divisions")
  const [selectedState, setSelectedState] = useState("All States")
  const [selectedType, setSelectedType] = useState("All Types")
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("rating")

  useEffect(() => {
    loadSuppliers()
  }, [])

  const loadSuppliers = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/search-suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "construction suppliers vendors",
          limit: 100,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setSuppliers(data.suppliers || [])
      }
    } catch (error) {
      console.error("Failed to load suppliers:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setLoading(true)
    try {
      const response = await fetch("/api/search-suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          division: selectedDivision,
          state: selectedState,
          type: selectedType,
          limit: 100,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setSuppliers(data.suppliers || [])
      }
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredSuppliers = suppliers
    .filter((supplier) => {
      const matchesSearch =
        !searchQuery ||
        supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        supplier.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesDivision = selectedDivision === "All Divisions" || supplier.divisions.includes(selectedDivision)
      const matchesState = selectedState === "All States" || supplier.location.state === selectedState
      const matchesType = selectedType === "All Types" || supplier.type === selectedType

      return matchesSearch && matchesDivision && matchesState && matchesType
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "name":
          return a.name.localeCompare(b.name)
        case "location":
          return a.location.state.localeCompare(b.location.state)
        default:
          return 0
      }
    })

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
    "Division 11 - Equipment",
    "Division 12 - Furnishings",
    "Division 13 - Special Construction",
    "Division 14 - Conveying Equipment",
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

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Construction Suppliers Directory</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive directory of construction suppliers, vendors, and distributors across the United States
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search suppliers, specialties, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
            </div>
            <Button onClick={handleSearch} disabled={loading} className="bg-orange-600 hover:bg-orange-700">
              {loading ? "Searching..." : "Search"}
            </Button>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {showFilters && (
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                    <SelectTrigger>
                      <SelectValue placeholder="Division" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Divisions">All Divisions</SelectItem>
                      {divisions.map((division) => (
                        <SelectItem key={division} value={division}>
                          {division}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All States">All States</SelectItem>
                      {states.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Supplier Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Types">All Types</SelectItem>
                      <SelectItem value="National">National</SelectItem>
                      <SelectItem value="Regional">Regional</SelectItem>
                      <SelectItem value="Local">Local</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">Rating</SelectItem>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="location">Location</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredSuppliers.length} suppliers
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
            <p className="mt-2 text-muted-foreground">Loading suppliers...</p>
          </div>
        )}

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuppliers.map((supplier) => (
            <Card key={supplier.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-lg">{supplier.name}</CardTitle>
                      {supplier.verified && (
                        <Badge variant="default" className="bg-green-600 text-xs">
                          <Award className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {supplier.type}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{supplier.rating}</span>
                        <span className="text-xs text-muted-foreground">({supplier.reviewCount})</span>
                      </div>
                    </div>
                  </div>
                  <Building2 className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{supplier.description}</p>

                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {supplier.location.city}, {supplier.location.state}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {supplier.location.region}
                  </Badge>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-1">
                    {supplier.specialties.slice(0, 3).map((specialty) => (
                      <Badge key={specialty} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                    {supplier.specialties.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{supplier.specialties.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Divisions:</h4>
                  <div className="flex flex-wrap gap-1">
                    {supplier.divisions.slice(0, 2).map((division) => (
                      <Badge key={division} variant="secondary" className="text-xs">
                        {division.split(" - ")[0]}
                      </Badge>
                    ))}
                    {supplier.divisions.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{supplier.divisions.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Truck className="h-3 w-3" />
                    <span>{supplier.deliveryRadius} mi</span>
                  </div>
                  {supplier.minimumOrder && <div>Min: ${supplier.minimumOrder}</div>}
                </div>

                <div className="flex gap-2">
                  {supplier.contact.website && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(supplier.contact.website, "_blank")}
                      className="flex-1"
                    >
                      <Globe className="h-3 w-3 mr-1" />
                      Website
                    </Button>
                  )}
                  {supplier.contact.phone && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(`tel:${supplier.contact.phone}`, "_self")}
                      className="flex-1"
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredSuppliers.length === 0 && !loading && (
          <div className="text-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No suppliers found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
          </div>
        )}

        {/* Load More */}
        {filteredSuppliers.length > 0 && (
          <div className="text-center mt-8">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Load More Suppliers
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
