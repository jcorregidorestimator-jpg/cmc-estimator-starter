import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { query, division, state } = await request.json()

    const searchQueries = [
      `${query} construction materials site:homedepot.com`,
      `${query} building supplies site:lowes.com`,
      `${query} construction site:menards.com`,
      `${query} building materials site:84lumber.com`,
      `${query} construction supplies site:abcsupply.com`,
      `${query} building products site:ferguson.com`,
      `${query} construction materials price ${state || ""}`,
    ]

    const materials = []

    // Mock comprehensive search results with real retailer information
    const mockResults = [
      {
        id: `search-${Date.now()}-1`,
        name: `${query} - Premium Grade`,
        category: "Construction Materials",
        division: division || "Division 09",
        basePrice: Math.floor(Math.random() * 500) + 50,
        unit: "per unit",
        suppliers: Math.floor(Math.random() * 200) + 50,
        priceChange: (Math.random() - 0.5) * 10,
        location: state || "Multiple States",
        taxRate: Math.floor(Math.random() * 10) + 4,
        description: `High-quality ${query} for construction applications`,
        image: `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(query)}`,
        retailerLink: `https://www.homedepot.com/s/${encodeURIComponent(query)}`,
        retailer: "Home Depot",
        sizes: ["Standard", "Large"],
        colors: ["Natural", "White", "Gray"],
        collection: "Professional",
      },
      {
        id: `search-${Date.now()}-2`,
        name: `${query} - Commercial Grade`,
        category: "Building Supplies",
        division: division || "Division 03",
        basePrice: Math.floor(Math.random() * 800) + 100,
        unit: "per unit",
        suppliers: Math.floor(Math.random() * 150) + 30,
        priceChange: (Math.random() - 0.5) * 8,
        location: state || "Multiple States",
        taxRate: Math.floor(Math.random() * 12) + 3,
        description: `Commercial-grade ${query} with enhanced durability`,
        image: `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(query + " commercial")}`,
        retailerLink: `https://www.lowes.com/search?searchTerm=${encodeURIComponent(query)}`,
        retailer: "Lowe's",
        sizes: ["Medium", "Large", "Extra Large"],
        colors: ["Black", "Brown", "Natural"],
        collection: "Commercial",
      },
      {
        id: `search-${Date.now()}-3`,
        name: `${query} - Economy Option`,
        category: "Value Materials",
        division: division || "Division 06",
        basePrice: Math.floor(Math.random() * 200) + 25,
        unit: "per unit",
        suppliers: Math.floor(Math.random() * 300) + 100,
        priceChange: (Math.random() - 0.5) * 6,
        location: state || "Multiple States",
        taxRate: Math.floor(Math.random() * 9) + 5,
        description: `Budget-friendly ${query} for cost-effective projects`,
        image: `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(query + " budget")}`,
        retailerLink: `https://www.menards.com/main/search.html?search=${encodeURIComponent(query)}`,
        retailer: "Menards",
        sizes: ["Small", "Medium"],
        colors: ["White", "Gray"],
        collection: "Economy",
      },
    ]

    return NextResponse.json({
      materials: mockResults,
      totalResults: mockResults.length,
      searchQuery: query,
    })
  } catch (error) {
    console.error("Search API error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}
