"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Filter, X, MapPin, Star } from "lucide-react"

interface SearchFilters {
  query: string
  location: string
  categories: string[]
  priceRange: string[]
  minRating: number
  employeeCount: string[]
  established: [number, number]
  verified: boolean
}

interface AdvancedSearchProps {
  onFiltersChange: (filters: SearchFilters) => void
  totalResults: number
}

const categories = [
  "Lumber",
  "Concrete",
  "Steel",
  "Roofing",
  "Insulation",
  "Drywall",
  "Flooring",
  "Windows",
  "Doors",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Paint",
  "Hardware",
  "Tools",
  "Safety Equipment",
  "Masonry",
  "Tile",
]

const employeeCounts = ["1-10", "11-50", "51-100", "101-500", "501-1000", "1000+"]
const priceRanges = ["Budget", "Mid-Range", "Premium"]

export function AdvancedSearch({ onFiltersChange, totalResults }: AdvancedSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: "",
    location: "",
    categories: [],
    priceRange: [],
    minRating: 0,
    employeeCount: [],
    established: [1950, 2024],
    verified: false,
  })

  const [showAdvanced, setShowAdvanced] = useState(false)

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFiltersChange(updated)
  }

  const clearFilters = () => {
    const cleared: SearchFilters = {
      query: "",
      location: "",
      categories: [],
      priceRange: [],
      minRating: 0,
      employeeCount: [],
      established: [1950, 2024],
      verified: false,
    }
    setFilters(cleared)
    onFiltersChange(cleared)
  }

  const activeFiltersCount =
    (filters.categories.length > 0 ? 1 : 0) +
    (filters.priceRange.length > 0 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.employeeCount.length > 0 ? 1 : 0) +
    (filters.established[0] > 1950 || filters.established[1] < 2024 ? 1 : 0) +
    (filters.verified ? 1 : 0) +
    (filters.location ? 1 : 0)

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search suppliers, materials, or services..."
                value={filters.query}
                onChange={(e) => updateFilters({ query: e.target.value })}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Location (City, State)"
                value={filters.location}
                onChange={(e) => updateFilters({ location: e.target.value })}
                className="pl-10 w-48"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>

          <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
            <span>{totalResults.toLocaleString()} suppliers found</span>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-4 w-4 mr-1" />
                Clear filters
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Advanced Filters */}
      {showAdvanced && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Advanced Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Categories */}
              <div>
                <h4 className="font-medium mb-3">Categories</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={filters.categories.includes(category)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFilters({ categories: [...filters.categories, category] })
                          } else {
                            updateFilters({ categories: filters.categories.filter((c) => c !== category) })
                          }
                        }}
                      />
                      <label htmlFor={category} className="text-sm">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="font-medium mb-3">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <div key={range} className="flex items-center space-x-2">
                      <Checkbox
                        id={range}
                        checked={filters.priceRange.includes(range)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFilters({ priceRange: [...filters.priceRange, range] })
                          } else {
                            updateFilters({ priceRange: filters.priceRange.filter((r) => r !== range) })
                          }
                        }}
                      />
                      <label htmlFor={range} className="text-sm">
                        {range}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Employee Count */}
              <div>
                <h4 className="font-medium mb-3">Company Size</h4>
                <div className="space-y-2">
                  {employeeCounts.map((count) => (
                    <div key={count} className="flex items-center space-x-2">
                      <Checkbox
                        id={count}
                        checked={filters.employeeCount.includes(count)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFilters({ employeeCount: [...filters.employeeCount, count] })
                          } else {
                            updateFilters({ employeeCount: filters.employeeCount.filter((c) => c !== count) })
                          }
                        }}
                      />
                      <label htmlFor={count} className="text-sm">
                        {count} employees
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Rating Filter */}
              <div>
                <h4 className="font-medium mb-3">Minimum Rating</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm">{filters.minRating.toFixed(1)} and above</span>
                  </div>
                  <Slider
                    value={[filters.minRating]}
                    onValueChange={([value]) => updateFilters({ minRating: value })}
                    max={5}
                    min={0}
                    step={0.1}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Established Year */}
              <div>
                <h4 className="font-medium mb-3">Established</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>{filters.established[0]}</span>
                    <span>{filters.established[1]}</span>
                  </div>
                  <Slider
                    value={filters.established}
                    onValueChange={(value) => updateFilters({ established: value as [number, number] })}
                    max={2024}
                    min={1950}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Verified Suppliers */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="verified"
                checked={filters.verified}
                onCheckedChange={(checked) => updateFilters({ verified: !!checked })}
              />
              <label htmlFor="verified" className="text-sm font-medium">
                Show only verified suppliers
              </label>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
