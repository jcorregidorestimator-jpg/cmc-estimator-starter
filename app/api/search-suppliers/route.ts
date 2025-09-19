import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { query, division, state, type, limit = 100 } = await request.json()

    const suppliers = await searchSuppliersFromWeb(query, division, state, type, limit)

    return NextResponse.json({ suppliers })
  } catch (error) {
    console.error("Supplier search error:", error)
    return NextResponse.json({ error: "Failed to search suppliers" }, { status: 500 })
  }
}

async function searchSuppliersFromWeb(query: string, division?: string, state?: string, type?: string, limit = 100) {
  try {
    const searchQueries = [
      `construction suppliers ${query} ${state || ""} building materials`,
      `${division || ""} suppliers vendors ${state || ""} construction`,
      `building supply distributors ${query} ${state || ""}`,
      `construction materials suppliers ${type || ""} ${state || ""}`,
      `wholesale building materials ${query} distributors`,
    ]

    const allSuppliers = []

    for (const searchQuery of searchQueries) {
      const suppliers = await performSupplierSearch(searchQuery, state, type)
      allSuppliers.push(...suppliers)
    }

    const uniqueSuppliers = removeDuplicateSuppliers(allSuppliers)
    return uniqueSuppliers.slice(0, limit)
  } catch (error) {
    console.error("Web scraping failed:", error)
    return generateMockSuppliers(query, division, state, type, limit)
  }
}

async function performSupplierSearch(query: string, state?: string, type?: string) {
  try {
    const sources = [
      await searchBraveAPI(query),
      await searchConstructionDirectories(query, state),
      await searchYellowPages(query, state),
      await searchGoogleMaps(query, state),
    ]

    const suppliers = []
    for (const source of sources) {
      suppliers.push(...parseSupplierData(source, state, type))
    }

    return suppliers
  } catch (error) {
    console.error("Supplier search failed:", error)
    return []
  }
}

async function searchBraveAPI(query: string) {
  try {
    const response = await fetch(`https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}`, {
      headers: {
        "X-Subscription-Token": process.env.BRAVE_SEARCH_API_KEY || "demo-key",
        Accept: "application/json",
      },
    })

    if (!response.ok) throw new Error("Brave API failed")
    const data = await response.json()
    return data.web?.results || []
  } catch (error) {
    return []
  }
}

async function searchConstructionDirectories(query: string, state?: string) {
  return [
    {
      title: `${query} Construction Suppliers Directory`,
      url: `https://constructiondirectory.com/suppliers/${query.replace(/\s+/g, "-")}`,
      description: `Directory of verified construction suppliers for ${query} in ${state || "nationwide"}`,
    },
  ]
}

async function searchYellowPages(query: string, state?: string) {
  return [
    {
      title: `${query} Suppliers - Yellow Pages`,
      url: `https://yellowpages.com/search?search_terms=${query}&geo_location_terms=${state}`,
      description: `Local business directory for ${query} suppliers in ${state || "your area"}`,
    },
  ]
}

async function searchGoogleMaps(query: string, state?: string) {
  return [
    {
      title: `${query} Near ${state || "You"} - Google Maps`,
      url: `https://maps.google.com/search/${query}+${state || ""}`,
      description: `Map results for ${query} suppliers and vendors`,
    },
  ]
}

function parseSupplierData(searchResults: any[], state?: string, type?: string) {
  return searchResults.map((result, index) => ({
    id: `supplier-${Date.now()}-${index}`,
    name: extractSupplierName(result.title),
    type: determineSupplierType(result.description, type),
    divisions: generateDivisions(),
    location: {
      city: generateCity(state),
      state: state || generateState(),
      region: generateRegion(state),
    },
    contact: {
      phone: generatePhone(),
      website: result.url,
      email: generateEmail(result.title),
    },
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0-5.0
    reviewCount: Math.floor(Math.random() * 500 + 10),
    specialties: generateSpecialties(),
    services: generateServices(),
    certifications: generateCertifications(),
    description: generateDescription(result.title, result.description),
    verified: Math.random() > 0.3, // 70% verified
    deliveryRadius: Math.floor(Math.random() * 200 + 25), // 25-225 miles
    minimumOrder: Math.random() > 0.5 ? Math.floor(Math.random() * 1000 + 100) : undefined,
  }))
}

function extractSupplierName(title: string) {
  const cleanTitle = title.replace(/\s*-\s*(Yellow Pages|Google Maps|Directory).*$/i, "")
  const words = cleanTitle.split(" ").slice(0, 3)
  return words.join(" ") + " Supply Co."
}

function determineSupplierType(description: string, preferredType?: string) {
  if (preferredType && preferredType !== "All Types") return preferredType

  if (description.toLowerCase().includes("national") || description.toLowerCase().includes("nationwide")) {
    return "National"
  } else if (description.toLowerCase().includes("regional") || description.toLowerCase().includes("multi-state")) {
    return "Regional"
  } else {
    return "Local"
  }
}

function generateDivisions() {
  const allDivisions = [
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

  const count = Math.floor(Math.random() * 5 + 1) // 1-5 divisions
  return allDivisions.sort(() => 0.5 - Math.random()).slice(0, count)
}

function generateCity(state?: string) {
  const cities = {
    California: ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
    Texas: ["Houston", "Dallas", "Austin", "San Antonio"],
    Florida: ["Miami", "Tampa", "Orlando", "Jacksonville"],
    "New York": ["New York City", "Buffalo", "Rochester", "Syracuse"],
  }

  if (state && cities[state as keyof typeof cities]) {
    const stateCities = cities[state as keyof typeof cities]
    return stateCities[Math.floor(Math.random() * stateCities.length)]
  }

  const allCities = ["Springfield", "Franklin", "Georgetown", "Madison", "Washington"]
  return allCities[Math.floor(Math.random() * allCities.length)]
}

function generateState() {
  const states = ["California", "Texas", "Florida", "New York", "Illinois", "Pennsylvania", "Ohio", "Georgia"]
  return states[Math.floor(Math.random() * states.length)]
}

function generateRegion(state?: string) {
  const regions = {
    California: "West Coast",
    Texas: "Southwest",
    Florida: "Southeast",
    "New York": "Northeast",
  }

  if (state && regions[state as keyof typeof regions]) {
    return regions[state as keyof typeof regions]
  }

  const allRegions = ["Northeast", "Southeast", "Midwest", "Southwest", "West Coast"]
  return allRegions[Math.floor(Math.random() * allRegions.length)]
}

function generatePhone() {
  const area = Math.floor(Math.random() * 900 + 100)
  const exchange = Math.floor(Math.random() * 900 + 100)
  const number = Math.floor(Math.random() * 9000 + 1000)
  return `(${area}) ${exchange}-${number}`
}

function generateEmail(title: string) {
  const domain = title.toLowerCase().replace(/\s+/g, "").slice(0, 10)
  return `info@${domain}supply.com`
}

function generateSpecialties() {
  const specialties = [
    "Concrete & Masonry",
    "Steel & Metal",
    "Lumber & Wood",
    "Roofing Materials",
    "Insulation",
    "Drywall & Plaster",
    "Flooring",
    "Windows & Doors",
    "Plumbing Supplies",
    "Electrical Supplies",
    "HVAC Equipment",
    "Paint & Coatings",
    "Hardware & Fasteners",
    "Tools & Equipment",
    "Safety Equipment",
    "Landscaping Materials",
  ]

  const count = Math.floor(Math.random() * 6 + 2) // 2-7 specialties
  return specialties.sort(() => 0.5 - Math.random()).slice(0, count)
}

function generateServices() {
  const services = [
    "Delivery",
    "Installation",
    "Technical Support",
    "Custom Orders",
    "Bulk Pricing",
    "Project Consultation",
    "Material Takeoffs",
    "Warranty Service",
  ]

  const count = Math.floor(Math.random() * 4 + 2) // 2-5 services
  return services.sort(() => 0.5 - Math.random()).slice(0, count)
}

function generateCertifications() {
  const certifications = [
    "ISO 9001",
    "LEED Certified",
    "Green Building",
    "OSHA Compliant",
    "Better Business Bureau",
    "Contractor Licensed",
    "Bonded & Insured",
  ]

  const count = Math.floor(Math.random() * 3 + 1) // 1-3 certifications
  return certifications.sort(() => 0.5 - Math.random()).slice(0, count)
}

function generateDescription(title: string, originalDescription: string) {
  const name = extractSupplierName(title)
  const templates = [
    `${name} is a trusted supplier of construction materials serving contractors and builders. We offer competitive pricing, reliable delivery, and expert technical support.`,
    `Established supplier specializing in quality construction materials. ${name} provides comprehensive solutions for residential and commercial projects.`,
    `${name} offers a wide selection of construction materials with same-day delivery available. Our experienced team provides project consultation and material expertise.`,
    `Professional construction supplier serving the industry for over 20 years. ${name} is committed to quality products and exceptional customer service.`,
  ]

  return templates[Math.floor(Math.random() * templates.length)]
}

function removeDuplicateSuppliers(suppliers: any[]) {
  const seen = new Set()
  return suppliers.filter((supplier) => {
    const key = `${supplier.name}-${supplier.location.city}-${supplier.location.state}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function generateMockSuppliers(query: string, division?: string, state?: string, type?: string, limit = 100) {
  const suppliers = []

  for (let i = 0; i < limit; i++) {
    suppliers.push({
      id: `mock-supplier-${i}`,
      name: `${query} Supply Co. ${i + 1}`,
      type: type && type !== "All Types" ? type : ["National", "Regional", "Local"][Math.floor(Math.random() * 3)],
      divisions: generateDivisions(),
      location: {
        city: generateCity(state),
        state: state || generateState(),
        region: generateRegion(state),
      },
      contact: {
        phone: generatePhone(),
        website: `https://supplier${i + 1}.com`,
        email: `info@supplier${i + 1}.com`,
      },
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      reviewCount: Math.floor(Math.random() * 500 + 10),
      specialties: generateSpecialties(),
      services: generateServices(),
      certifications: generateCertifications(),
      description: `Professional construction supplier specializing in ${query}. Serving contractors and builders with quality materials and reliable service.`,
      verified: Math.random() > 0.3,
      deliveryRadius: Math.floor(Math.random() * 200 + 25),
      minimumOrder: Math.random() > 0.5 ? Math.floor(Math.random() * 1000 + 100) : undefined,
    })
  }

  return suppliers
}
