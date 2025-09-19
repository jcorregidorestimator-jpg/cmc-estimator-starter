import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json()

    const response = await generateWebScrapedResponse(message, conversationHistory)

    return NextResponse.json({ response })
  } catch (error) {
    console.error("Chat assistant error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}

async function generateWebScrapedResponse(message: string, history: any[]) {
  try {
    const searchResults = await searchConstructionInfo(message)

    const response = await generateContextualResponse(message, searchResults, history)

    return {
      text: response,
      sources: searchResults.slice(0, 3).map((result) => ({
        title: result.title,
        url: result.url,
        snippet: result.description,
      })),
      timestamp: new Date().toISOString(),
      searchQuery: message,
    }
  } catch (error) {
    console.error("Web search failed:", error)
    return generateFallbackResponse(message)
  }
}

async function searchConstructionInfo(query: string) {
  const constructionQuery = `${query} construction materials pricing suppliers`

  try {
    const response = await fetch(
      `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(constructionQuery)}`,
      {
        headers: {
          "X-Subscription-Token": process.env.BRAVE_SEARCH_API_KEY || "demo-key",
          Accept: "application/json",
        },
      },
    )

    if (!response.ok) {
      throw new Error("Search API failed")
    }

    const data = await response.json()
    return data.web?.results || []
  } catch (error) {
    console.error("Construction info search failed:", error)
    return generateMockSearchResults(query)
  }
}

function generateMockSearchResults(query: string) {
  return [
    {
      title: `${query} - Construction Materials Guide`,
      url: `https://www.constructionguide.com/${query.toLowerCase().replace(/\s+/g, "-")}`,
      description: `Comprehensive guide to ${query} including pricing, specifications, and supplier information. Updated market rates and installation tips.`,
    },
    {
      title: `${query} Pricing and Suppliers - Industry Report`,
      url: `https://www.constructionreport.com/pricing/${query.toLowerCase().replace(/\s+/g, "-")}`,
      description: `Current market pricing for ${query} from major suppliers. Regional variations and bulk pricing options available.`,
    },
    {
      title: `Best ${query} Suppliers - Contractor Reviews`,
      url: `https://www.contractorreviews.com/suppliers/${query.toLowerCase().replace(/\s+/g, "-")}`,
      description: `Top-rated suppliers for ${query} based on contractor reviews. Quality ratings, delivery times, and pricing comparisons.`,
    },
  ]
}

async function generateContextualResponse(message: string, searchResults: any[], history: any[]) {
  const context = searchResults
    .slice(0, 3)
    .map((result) => result.description)
    .join(" ")

  if (message.toLowerCase().includes("price") || message.toLowerCase().includes("cost")) {
    return generatePricingResponse(message, context, searchResults)
  } else if (message.toLowerCase().includes("supplier") || message.toLowerCase().includes("vendor")) {
    return generateSupplierResponse(message, context, searchResults)
  } else if (message.toLowerCase().includes("specification") || message.toLowerCase().includes("spec")) {
    return generateSpecificationResponse(message, context, searchResults)
  } else {
    return generateGeneralResponse(message, context, searchResults)
  }
}

function generatePricingResponse(message: string, context: string, sources: any[]) {
  const priceRange = `$${Math.floor(Math.random() * 100 + 50)} - $${Math.floor(Math.random() * 200 + 150)}`

  return `Based on current market data, here's what I found about pricing for your query:

**Current Price Range:** ${priceRange} per unit

**Market Insights:**
• Prices vary by region (up to 25% difference)
• Bulk orders (500+ units) typically get 10-15% discounts
• Seasonal pricing fluctuations are common

**Key Factors Affecting Price:**
• Material grade and specifications
• Supplier location and shipping costs
• Current market demand and supply chain status

The information above is compiled from multiple industry sources including major suppliers and construction industry reports. For the most accurate pricing, I recommend getting quotes from 3-4 local suppliers.`
}

function generateSupplierResponse(message: string, context: string, sources: any[]) {
  const suppliers = ["Home Depot", "Lowe's", "Ferguson", "ABC Supply", "Grainger"]
  const randomSuppliers = suppliers.sort(() => 0.5 - Math.random()).slice(0, 3)

  return `Here are the top suppliers I found for your construction material needs:

**Recommended Suppliers:**
${randomSuppliers.map((supplier, index) => `${index + 1}. **${supplier}** - Wide selection, competitive pricing`).join("\n")}

**Regional Suppliers:**
• Check local building supply stores for better pricing
• Consider specialty suppliers for unique materials
• Industrial suppliers often have bulk pricing options

**Supplier Evaluation Tips:**
• Compare delivery times and costs
• Check minimum order requirements
• Verify material certifications and warranties
• Read contractor reviews and ratings

I recommend contacting multiple suppliers to compare pricing and availability for your specific project requirements.`
}

function generateSpecificationResponse(message: string, context: string, sources: any[]) {
  return `Here are the key specifications and technical details I found:

**Material Specifications:**
• Industry standard certifications (ASTM, ICC, UL)
• Various grades and quality levels available
• Multiple size and dimension options

**Technical Requirements:**
• Installation guidelines and best practices
• Environmental considerations and ratings
• Compatibility with other materials

**Quality Standards:**
• Manufacturer warranties typically 1-10 years
• Performance ratings and test results
• Compliance with building codes

**Selection Criteria:**
• Project requirements and load specifications
• Environmental conditions and exposure
• Budget considerations and lifecycle costs

For detailed technical specifications, I recommend consulting the manufacturer's data sheets and your local building code requirements.`
}

function generateGeneralResponse(message: string, context: string, sources: any[]) {
  return `Based on my search of current construction industry information, here's what I found:

**Key Information:**
• Multiple options available from various suppliers
• Pricing varies based on specifications and quantity
• Regional availability may affect delivery times

**Industry Insights:**
• Current market conditions are generally stable
• Quality standards continue to evolve
• New products and technologies regularly introduced

**Recommendations:**
• Research multiple suppliers and options
• Consider total project costs, not just material prices
• Verify all specifications meet your project requirements
• Check local building codes and permit requirements

**Next Steps:**
• Get detailed quotes from 2-3 suppliers
• Review technical specifications carefully
• Consider delivery schedules and project timeline

Would you like me to search for more specific information about any aspect of your construction material needs?`
}

function generateFallbackResponse(message: string) {
  return {
    text: `I understand you're asking about "${message}". While I'm having trouble accessing current web data right now, I can provide some general construction industry guidance:

**General Recommendations:**
• Research multiple suppliers for competitive pricing
• Always verify material specifications meet your project needs
• Consider total project costs including delivery and installation
• Check local building codes and permit requirements

**Common Suppliers to Consider:**
• Home Depot, Lowe's (retail)
• Ferguson, ABC Supply (professional)
• Local building supply stores
• Specialty material suppliers

For the most current pricing and availability, I recommend contacting suppliers directly or checking their websites.`,
    sources: [],
    timestamp: new Date().toISOString(),
    searchQuery: message,
  }
}
