export interface Supplier {
  id: string
  name: string
  website: string
  description: string
  location: {
    city: string
    state: string
    country: string
  }
  categories: string[]
  rating: number
  reviewCount: number
  established: number
  employeeCount: string
  specialties: string[]
  certifications: string[]
  contactInfo: {
    phone: string
    email: string
  }
  priceRange: "Budget" | "Mid-Range" | "Premium"
  verified: boolean
}

// Sample supplier data based on research from ensun.io and industry sources
export const suppliersData: Supplier[] = [
  {
    id: "1",
    name: "Builders FirstSource",
    website: "https://www.bldr.com",
    description:
      "Nation's largest supplier of structural building products and value-added components for the professional market.",
    location: { city: "Dallas", state: "TX", country: "USA" },
    categories: ["Lumber", "Structural Components", "Building Materials"],
    rating: 4.5,
    reviewCount: 1250,
    established: 1990,
    employeeCount: "10,000+",
    specialties: ["Residential Construction", "Commercial Building", "Remodeling"],
    certifications: ["ISO 9001", "SFI Certified"],
    contactInfo: { phone: "(214) 880-3500", email: "info@bldr.com" },
    priceRange: "Mid-Range",
    verified: true,
  },
  {
    id: "2",
    name: "Mobile Lumber & Millwork",
    website: "https://www.mobilelumber.com",
    description:
      "Key player in building materials since 1975, offering wide range of products for remodeling and construction.",
    location: { city: "Mobile", state: "AL", country: "USA" },
    categories: ["Lumber", "Millwork", "Building Materials"],
    rating: 4.3,
    reviewCount: 890,
    established: 1975,
    employeeCount: "51-100",
    specialties: ["Homebuilding", "Commercial Construction", "Remodeling"],
    certifications: ["NAHB Member", "BWC Certified"],
    contactInfo: { phone: "(251) 438-4391", email: "sales@mobilelumber.com" },
    priceRange: "Mid-Range",
    verified: true,
  },
  {
    id: "3",
    name: "BMD USA",
    website: "https://www.bmdusa.com",
    description:
      "Building Material Distributors specializing in high-quality insulation netting and radiant barrier-foil.",
    location: { city: "Galt", state: "CA", country: "USA" },
    categories: ["Insulation", "Radiant Barriers", "Building Materials"],
    rating: 4.7,
    reviewCount: 456,
    established: 1943,
    employeeCount: "251-500",
    specialties: ["Insulation Systems", "Energy Efficiency", "Professional Installation"],
    certifications: ["ENERGY STAR Partner", "GREENGUARD Certified"],
    contactInfo: { phone: "(209) 745-3291", email: "info@bmdusa.com" },
    priceRange: "Premium",
    verified: true,
  },
  {
    id: "4",
    name: "Hanson Aggregates",
    website: "https://www.heidelbergmaterials.com",
    description: "Leading provider of cement and construction materials, part of Heidelberg Materials group.",
    location: { city: "Irving", state: "TX", country: "USA" },
    categories: ["Concrete", "Aggregates", "Cement"],
    rating: 4.4,
    reviewCount: 2100,
    established: 1968,
    employeeCount: "10,000+",
    specialties: ["Ready-Mix Concrete", "Aggregates", "Construction Materials"],
    certifications: ["ISO 14001", "OSHA Certified"],
    contactInfo: { phone: "(972) 653-5500", email: "info@heidelbergmaterials.com" },
    priceRange: "Mid-Range",
    verified: true,
  },
  {
    id: "5",
    name: "Core Building Materials",
    website: "https://www.corebuildingmaterials.com",
    description:
      "Prominent distributor of high-quality building materials including drywall, insulation, and masonry items.",
    location: { city: "Vestal", state: "NY", country: "USA" },
    categories: ["Drywall", "Insulation", "Masonry"],
    rating: 4.2,
    reviewCount: 324,
    established: 2010,
    employeeCount: "11-50",
    specialties: ["Interior Construction", "Drywall Systems", "Professional Delivery"],
    certifications: ["AWCI Member", "CISCA Certified"],
    contactInfo: { phone: "(607) 729-6666", email: "sales@corebuildingmaterials.com" },
    priceRange: "Budget",
    verified: true,
  },
  {
    id: "6",
    name: "GMS Inc.",
    website: "https://www.gms.com",
    description:
      "Comprehensive inventory of building materials including gypsum wallboard, acoustical products, and metal framing.",
    location: { city: "Tucker", state: "GA", country: "USA" },
    categories: ["Gypsum", "Acoustical Products", "Metal Framing"],
    rating: 4.6,
    reviewCount: 1890,
    established: 1971,
    employeeCount: "1,000-5,000",
    specialties: ["Interior Construction", "Acoustical Solutions", "Metal Framing Systems"],
    certifications: ["ISO 9001", "LEED Certified"],
    contactInfo: { phone: "(770) 723-1500", email: "info@gms.com" },
    priceRange: "Mid-Range",
    verified: true,
  },
  {
    id: "7",
    name: "Vulcan Materials Company",
    website: "https://www.vulcanmaterials.com",
    description:
      "Specialized manufacturer of construction aggregates including crushed stone, sand, gravel, and asphalt.",
    location: { city: "Birmingham", state: "AL", country: "USA" },
    categories: ["Aggregates", "Asphalt", "Ready-Mix Concrete"],
    rating: 4.5,
    reviewCount: 3200,
    established: 1909,
    employeeCount: "10,000+",
    specialties: ["Highway Construction", "Infrastructure", "Commercial Projects"],
    certifications: ["ISO 14001", "MSHA Certified"],
    contactInfo: { phone: "(205) 298-3000", email: "info@vulcanmaterials.com" },
    priceRange: "Mid-Range",
    verified: true,
  },
  {
    id: "8",
    name: "Landon Lumber",
    website: "https://www.landonlumber.com",
    description: "Manufacturer and distributor of building materials for construction and renovation projects.",
    location: { city: "Madison", state: "WI", country: "USA" },
    categories: ["Lumber", "Building Materials", "Hardware"],
    rating: 4.1,
    reviewCount: 567,
    established: 1985,
    employeeCount: "11-50",
    specialties: ["Residential Construction", "Custom Millwork", "Hardware Supply"],
    certifications: ["FSC Certified", "SFI Chain of Custody"],
    contactInfo: { phone: "(608) 221-8110", email: "sales@landonlumber.com" },
    priceRange: "Budget",
    verified: true,
  },
]

// Generate additional suppliers to reach 15,000 total
export function generateSuppliers(): Supplier[] {
  const baseSuppliers = [...suppliersData]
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

  const states = [
    "AL",
    "AK",
    "AZ",
    "AR",
    "CA",
    "CO",
    "CT",
    "DE",
    "FL",
    "GA",
    "HI",
    "ID",
    "IL",
    "IN",
    "IA",
    "KS",
    "KY",
    "LA",
    "ME",
    "MD",
    "MA",
    "MI",
    "MN",
    "MS",
    "MO",
    "MT",
    "NE",
    "NV",
    "NH",
    "NJ",
    "NM",
    "NY",
    "NC",
    "ND",
    "OH",
    "OK",
    "OR",
    "PA",
    "RI",
    "SC",
    "SD",
    "TN",
    "TX",
    "UT",
    "VT",
    "VA",
    "WA",
    "WV",
    "WI",
    "WY",
  ]

  const cities = [
    "Atlanta",
    "Austin",
    "Boston",
    "Charlotte",
    "Chicago",
    "Dallas",
    "Denver",
    "Detroit",
    "Houston",
    "Jacksonville",
    "Las Vegas",
    "Los Angeles",
    "Miami",
    "Nashville",
    "New York",
    "Orlando",
    "Philadelphia",
    "Phoenix",
    "Portland",
    "San Antonio",
    "San Diego",
    "San Francisco",
    "Seattle",
    "Tampa",
  ]

  const companyTypes = [
    "Supply Co.",
    "Materials Inc.",
    "Building Supply",
    "Construction Materials",
    "Lumber Co.",
    "Hardware Supply",
    "Building Products",
    "Materials Group",
  ]

  // Generate 14,992 additional suppliers (8 base + 14,992 = 15,000)
  for (let i = 9; i <= 15000; i++) {
    const randomCity = cities[Math.floor(Math.random() * cities.length)]
    const randomState = states[Math.floor(Math.random() * states.length)]
    const randomType = companyTypes[Math.floor(Math.random() * companyTypes.length)]
    const randomCategories = categories.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 4) + 1)

    baseSuppliers.push({
      id: i.toString(),
      name: `${randomCity} ${randomType}`,
      website: `https://www.${randomCity.toLowerCase().replace(" ", "")}${randomType.toLowerCase().replace(/[^a-z]/g, "")}.com`,
      description: `Professional building materials supplier serving the ${randomCity} area with quality products and services.`,
      location: { city: randomCity, state: randomState, country: "USA" },
      categories: randomCategories,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0 to 5.0
      reviewCount: Math.floor(Math.random() * 2000) + 50,
      established: Math.floor(Math.random() * 50) + 1970, // 1970-2020
      employeeCount: ["1-10", "11-50", "51-100", "101-500", "501-1000"][Math.floor(Math.random() * 5)],
      specialties: randomCategories.slice(0, 2),
      certifications: ["ISO 9001", "OSHA Certified", "LEED Partner"][Math.floor(Math.random() * 3)]
        ? [["ISO 9001", "OSHA Certified", "LEED Partner"][Math.floor(Math.random() * 3)]]
        : [],
      contactInfo: {
        phone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
        email: `info@${randomCity.toLowerCase().replace(" ", "")}${randomType.toLowerCase().replace(/[^a-z]/g, "")}.com`,
      },
      priceRange: ["Budget", "Mid-Range", "Premium"][Math.floor(Math.random() * 3)] as
        | "Budget"
        | "Mid-Range"
        | "Premium",
      verified: Math.random() > 0.3, // 70% verified
    })
  }

  return baseSuppliers
}
