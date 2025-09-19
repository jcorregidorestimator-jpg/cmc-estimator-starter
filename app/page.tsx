import { Header } from "@/components/header"
import { AIAssistant } from "@/components/ai-assistant"
import { FloatingChat } from "@/components/floating-chat"
import { SupplierDirectory } from "@/components/supplier-directory"
import { PricingDashboard } from "@/components/pricing-dashboard"
import { EstimatingDashboard } from "@/components/estimating-dashboard"
import { ReportsDashboard } from "@/components/reports-dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-balance mb-4">Construction Material Catalog</h1>
          <p className="text-xl text-muted-foreground text-pretty">
            Connect with 15,000+ verified building material suppliers across the United States. Compare prices, find
            local suppliers, and streamline your construction projects.
          </p>
        </div>

        <Tabs defaultValue="suppliers" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="suppliers">Supplier Directory</TabsTrigger>
            <TabsTrigger value="pricing">Material Pricing</TabsTrigger>
            <TabsTrigger value="estimating">Estimating</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="suppliers">
            <SupplierDirectory />
          </TabsContent>

          <TabsContent value="pricing">
            <PricingDashboard />
          </TabsContent>

          <TabsContent value="estimating">
            <EstimatingDashboard />
          </TabsContent>

          <TabsContent value="reports">
            <ReportsDashboard />
          </TabsContent>
        </Tabs>
      </main>
      <AIAssistant />
      <FloatingChat />
    </div>
  )
}
