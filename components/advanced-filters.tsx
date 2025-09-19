"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Filter, X } from "lucide-react"

interface FilterState {
  divisions: string[]
  states: string[]
  priceRange: [number, number]
  sizes: string[]
  colors: string[]
  collections: string[]
  suppliers: string[]
}

export function AdvancedFilters() {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    divisions: [],
    states: [],
    priceRange: [0, 10000],
    sizes: [],
    colors: [],
    collections: [],
    suppliers: [],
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

  const sizes = ["Small", "Medium", "Large", "Extra Large", "Custom"]
  const colors = ["White", "Black", "Gray", "Brown", "Red", "Blue", "Green", "Natural"]
  const collections = ["Standard", "Premium", "Professional", "Commercial", "Residential"]
  const suppliers = ["Home Depot", "Lowe's", "Menards", "84 Lumber", "ABC Supply", "Ferguson", "Local Suppliers"]

  const handleFilterChange = (category: keyof FilterState, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [category]: value,
    }))
  }

  const clearAllFilters = () => {
    setFilters({
      divisions: [],
      states: [],
      priceRange: [0, 10000],
      sizes: [],
      colors: [],
      collections: [],
      suppliers: [],
    })
  }

  const getActiveFilterCount = () => {
    return (
      filters.divisions.length +
      filters.states.length +
      filters.sizes.length +
      filters.colors.length +
      filters.collections.length +
      filters.suppliers.length
    )
  }

  return (
    <section className="py-8 bg-background border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <Button variant="outline" onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Advanced Filters
            {getActiveFilterCount() > 0 && (
              <Badge variant="secondary" className="ml-2">
                {getActiveFilterCount()}
              </Badge>
            )}
          </Button>

          {getActiveFilterCount() > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              <X className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          )}
        </div>

        {isOpen && (
          <Card>
            <CardHeader>
              <CardTitle>Filter Construction Materials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Divisions Filter */}
                <div className="space-y-3">
                  <h4 className="font-medium">Construction Divisions</h4>
                  <div className="max-h-40 overflow-y-auto space-y-2">
                    {divisions.map((division) => (
                      <div key={division} className="flex items-center space-x-2">
                        <Checkbox
                          id={division}
                          checked={filters.divisions.includes(division)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              handleFilterChange("divisions", [...filters.divisions, division])
                            } else {
                              handleFilterChange(
                                "divisions",
                                filters.divisions.filter((d) => d !== division),
                              )
                            }
                          }}
                        />
                        <label htmlFor={division} className="text-sm cursor-pointer">
                          {division}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* States Filter */}
                <div className="space-y-3">
                  <h4 className="font-medium">States</h4>
                  <Select
                    onValueChange={(value) => {
                      if (!filters.states.includes(value)) {
                        handleFilterChange("states", [...filters.states, value])
                      }
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select states" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex flex-wrap gap-1">
                    {filters.states.map((state) => (
                      <Badge key={state} variant="secondary" className="text-xs">
                        {state}
                        <button
                          onClick={() =>
                            handleFilterChange(
                              "states",
                              filters.states.filter((s) => s !== state),
                            )
                          }
                          className="ml-1 hover:text-destructive"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Suppliers Filter */}
                <div className="space-y-3">
                  <h4 className="font-medium">Suppliers</h4>
                  <div className="space-y-2">
                    {suppliers.map((supplier) => (
                      <div key={supplier} className="flex items-center space-x-2">
                        <Checkbox
                          id={supplier}
                          checked={filters.suppliers.includes(supplier)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              handleFilterChange("suppliers", [...filters.suppliers, supplier])
                            } else {
                              handleFilterChange(
                                "suppliers",
                                filters.suppliers.filter((s) => s !== supplier),
                              )
                            }
                          }}
                        />
                        <label htmlFor={supplier} className="text-sm cursor-pointer">
                          {supplier}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t">
                {/* Price Range */}
                <div className="space-y-3">
                  <h4 className="font-medium">Price Range</h4>
                  <div className="px-2">
                    <Slider
                      value={filters.priceRange}
                      onValueChange={(value) => handleFilterChange("priceRange", value as [number, number])}
                      max={10000}
                      min={0}
                      step={50}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground mt-1">
                      <span>${filters.priceRange[0]}</span>
                      <span>${filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Sizes */}
                <div className="space-y-3">
                  <h4 className="font-medium">Sizes</h4>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <Button
                        key={size}
                        variant={filters.sizes.includes(size) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (filters.sizes.includes(size)) {
                            handleFilterChange(
                              "sizes",
                              filters.sizes.filter((s) => s !== size),
                            )
                          } else {
                            handleFilterChange("sizes", [...filters.sizes, size])
                          }
                        }}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div className="space-y-3">
                  <h4 className="font-medium">Colors</h4>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color) => (
                      <Button
                        key={color}
                        variant={filters.colors.includes(color) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          if (filters.colors.includes(color)) {
                            handleFilterChange(
                              "colors",
                              filters.colors.filter((c) => c !== color),
                            )
                          } else {
                            handleFilterChange("colors", [...filters.colors, color])
                          }
                        }}
                      >
                        {color}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  Close
                </Button>
                <Button className="bg-orange-600 hover:bg-orange-700">Apply Filters ({getActiveFilterCount()})</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
