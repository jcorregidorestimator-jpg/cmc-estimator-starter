"use client"

import { useState, useMemo } from "react"
import { SupplierCard } from "@/components/supplier-card"
import { AdvancedSearch } from "@/components/advanced-search"
import { generateSuppliers, type Supplier } from "@/lib/suppliers-data"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Grid, List } from "lucide-react"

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

export function SupplierDirectory() {
  const [suppliers] = useState<Supplier[]>(() => generateSuppliers())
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
  const [sortBy, setSortBy] = useState<string>("name")
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const itemsPerPage = 24

  const filteredSuppliers = useMemo(() => {
    const filtered = suppliers.filter((supplier) => {
      // Text search
      if (filters.query) {
        const query = filters.query.toLowerCase()
        const searchableText = [
          supplier.name,
          supplier.description,
          ...supplier.categories,
          ...supplier.specialties,
          supplier.location.city,
          supplier.location.state,
        ]
          .join(" ")
          .toLowerCase()

        if (!searchableText.includes(query)) return false
      }

      // Location filter
      if (filters.location) {
        const location = filters.location.toLowerCase()
        const supplierLocation = `${supplier.location.city} ${supplier.location.state}`.toLowerCase()
        if (!supplierLocation.includes(location)) return false
      }

      // Categories filter
      if (filters.categories.length > 0) {
        if (!filters.categories.some((cat) => supplier.categories.includes(cat))) return false
      }

      // Price range filter
      if (filters.priceRange.length > 0) {
        if (!filters.priceRange.includes(supplier.priceRange)) return false
      }

      // Rating filter
      if (filters.minRating > 0) {
        if (supplier.rating < filters.minRating) return false
      }

      // Employee count filter
      if (filters.employeeCount.length > 0) {
        if (!filters.employeeCount.includes(supplier.employeeCount)) return false
      }

      // Established year filter
      if (supplier.established < filters.established[0] || supplier.established > filters.established[1]) {
        return false
      }

      // Verified filter
      if (filters.verified && !supplier.verified) return false

      return true
    })

    // Sort suppliers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "rating":
          return b.rating - a.rating
        case "established":
          return b.established - a.established
        case "reviews":
          return b.reviewCount - a.reviewCount
        case "location":
          return `${a.location.city}, ${a.location.state}`.localeCompare(`${b.location.city}, ${b.location.state}`)
        default:
          return 0
      }
    })

    return filtered
  }, [suppliers, filters, sortBy])

  const totalPages = Math.ceil(filteredSuppliers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedSuppliers = filteredSuppliers.slice(startIndex, startIndex + itemsPerPage)

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
    setCurrentPage(1) // Reset to first page when filters change
  }

  return (
    <div className="space-y-6">
      <AdvancedSearch onFiltersChange={handleFiltersChange} totalResults={filteredSuppliers.length} />

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="reviews">Most Reviews</SelectItem>
              <SelectItem value="established">Newest First</SelectItem>
              <SelectItem value="location">Location</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
            <Grid className="h-4 w-4" />
          </Button>
          <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results Grid */}
      {paginatedSuppliers.length > 0 ? (
        <div
          className={
            viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"
          }
        >
          {paginatedSuppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No suppliers found matching your criteria.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search terms.</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Button>
              )
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
