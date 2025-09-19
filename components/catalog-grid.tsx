"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, TrendingUp, TrendingDown, Building2, Package, Search, ExternalLink } from "lucide-react"

interface Material {
  id: string
  name: string
  category: string
  division: string
  basePrice: number
  unit: string
  suppliers: number
  priceChange: number
  location: string
  taxRate: number
  description: string
  image?: string
  retailerLink?: string
  retailer?: string
  sizes?: string[]
  colors?: string[]
  collection?: string
}

export function CatalogGrid() {
  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDivision, setSelectedDivision] = useState("All Divisions")
  const [selectedState, setSelectedState] = useState("All States")

  const initialMaterials: Material[] = [
    {
      id: "1",
      name: "MAPEI Keracolor Premium Grout",
      category: "Tile & Stone",
      division: "Division 09",
      basePrice: 24.98,
      unit: "per 25lb bag",
      suppliers: 156,
      priceChange: 2.3,
      location: "California",
      taxRate: 8.25,
      description: "Premium sanded grout for tile installations",
      image: "/mapei-grout-bag.jpg",
      retailerLink:
        "https://www.homedepot.com/p/MAPEI-Keracolor-Premium-25-lb-Bright-White-Sanded-Grout-KERAPREMIUM25BW/202924349",
      retailer: "Home Depot",
      sizes: ["10lb", "25lb"],
      colors: ["White", "Gray", "Bone", "Charcoal"],
      collection: "Premium",
    },
    {
      id: "2",
      name: "Quikrete Portland Cement",
      category: "Concrete",
      division: "Division 03",
      basePrice: 5.48,
      unit: "per 94lb bag",
      suppliers: 234,
      priceChange: -1.2,
      location: "Texas",
      taxRate: 6.25,
      description: "Type I Portland cement for general construction",
      image: "/quikrete-portland-cement-bag.jpg",
      retailerLink: "https://www.lowes.com/pd/QUIKRETE-94-lb-Portland-Cement/3006119",
      retailer: "Lowe's",
      sizes: ["94lb"],
      colors: ["Gray"],
      collection: "Standard",
    },
    {
      id: "3",
      name: "Owens Corning Duration Shingles",
      category: "Roofing",
      division: "Division 07",
      basePrice: 129.99,
      unit: "per square",
      suppliers: 89,
      priceChange: 4.1,
      location: "Florida",
      taxRate: 6.0,
      description: "Architectural shingles with SureNail technology",
      image: "/owens-corning-duration-shingles.jpg",
      retailerLink:
        "https://www.menards.com/main/building-materials/roofing/shingles/owens-corning-duration-architectural-shingles/p-1444440988684.htm",
      retailer: "Menards",
      sizes: ["Bundle", "Square"],
      colors: ["Onyx Black", "Estate Gray", "Driftwood"],
      collection: "Duration",
    },
  ]

  useEffect(() => {
    setMaterials(initialMaterials)
  }, [])

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setLoading(true)
    try {
      const response = await fetch("/api/search-construction-materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          division: selectedDivision,
          state: selectedState,
        }),
      })

      if (response.ok) {
        const results = await response.json()
        setMaterials(results.materials || [])
      }
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch =
      !searchQuery ||
      material.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      material.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDivision = !selectedDivision || material.division === selectedDivision
    const matchesState = !selectedState || material.location === selectedState

    return matchesSearch && matchesDivision && matchesState
  })

  const calculateTotalPrice = (basePrice: number, taxRate: number) => {
    return basePrice * (1 + taxRate / 100)
  }

  return (
    <section className="py-16 bg-muted/30" id="catalog">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Construction Materials Catalog</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-time pricing from verified suppliers and retailers across the United States
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search materials, products, or categories..."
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
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <Select value={selectedDivision} onValueChange={setSelectedDivision}>
              <SelectTrigger className="md:w-64">
                <SelectValue placeholder="Filter by Division" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Divisions">All Divisions</SelectItem>
                <SelectItem value="Division 03">Division 03 - Concrete</SelectItem>
                <SelectItem value="Division 04">Division 04 - Masonry</SelectItem>
                <SelectItem value="Division 05">Division 05 - Metals</SelectItem>
                <SelectItem value="Division 06">Division 06 - Wood</SelectItem>
                <SelectItem value="Division 07">Division 07 - Thermal & Moisture</SelectItem>
                <SelectItem value="Division 08">Division 08 - Openings</SelectItem>
                <SelectItem value="Division 09">Division 09 - Finishes</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="md:w-64">
                <SelectValue placeholder="Filter by State" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All States">All States</SelectItem>
                <SelectItem value="California">California</SelectItem>
                <SelectItem value="Texas">Texas</SelectItem>
                <SelectItem value="Florida">Florida</SelectItem>
                <SelectItem value="New York">New York</SelectItem>
                <SelectItem value="Georgia">Georgia</SelectItem>
                <SelectItem value="Oregon">Oregon</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
            <p className="mt-2 text-muted-foreground">Searching construction materials...</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => (
            <Card key={material.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                {material.image && (
                  <div className="w-full h-48 mb-3 rounded-lg overflow-hidden bg-muted">
                    <img
                      src={material.image || "/placeholder.svg"}
                      alt={material.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2 text-balance">{material.name}</CardTitle>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {material.division}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {material.category}
                      </Badge>
                      {material.retailer && (
                        <Badge variant="default" className="text-xs bg-orange-600">
                          {material.retailer}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Package className="h-5 w-5 text-muted-foreground flex-shrink-0 ml-2" />
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{material.description}</p>

                {material.sizes && material.sizes.length > 0 && (
                  <div>
                    <span className="text-sm font-medium">Sizes: </span>
                    <span className="text-sm text-muted-foreground">{material.sizes.join(", ")}</span>
                  </div>
                )}

                {material.colors && material.colors.length > 0 && (
                  <div>
                    <span className="text-sm font-medium">Colors: </span>
                    <span className="text-sm text-muted-foreground">{material.colors.join(", ")}</span>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Base Price:</span>
                    <span className="font-semibold">
                      ${material.basePrice.toFixed(2)} {material.unit}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Tax Rate:</span>
                    <span className="text-sm">{material.taxRate}%</span>
                  </div>

                  <div className="flex justify-between items-center border-t pt-2">
                    <span className="text-sm font-medium">Total Price:</span>
                    <span className="font-bold text-lg text-orange-600">
                      ${calculateTotalPrice(material.basePrice, material.taxRate).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span className="text-muted-foreground">{material.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {material.priceChange > 0 ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className={material.priceChange > 0 ? "text-green-600" : "text-red-600"}>
                      {material.priceChange > 0 ? "+" : ""}
                      {material.priceChange}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Building2 className="h-3 w-3" />
                    <span>{material.suppliers} suppliers</span>
                  </div>
                  {material.retailerLink ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(material.retailerLink, "_blank")}
                      className="flex items-center gap-1"
                    >
                      View Product
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMaterials.length === 0 && !loading && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No materials found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
          </div>
        )}

        <div className="text-center mt-12">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
            Load More Materials
          </Button>
        </div>
      </div>
    </section>
  )
}
