import { Building2, Menu, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-orange-600" />
              <div>
                <a href="/">
                  <h1 className="text-xl font-bold text-foreground hover:text-orange-600 transition-colors">
                    ConstructDB
                  </h1>
                  <p className="text-xs text-muted-foreground">Materials & Pricing Database</p>
                </a>
              </div>
            </div>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              1M+ Products
            </Badge>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="/#catalog" className="text-sm font-medium hover:text-orange-600 transition-colors">
              Catalog
            </a>
            <a href="/suppliers" className="text-sm font-medium hover:text-orange-600 transition-colors">
              Suppliers
            </a>
            <a href="/#estimating" className="text-sm font-medium hover:text-orange-600 transition-colors">
              Estimating
            </a>
            <a href="/#reports" className="text-sm font-medium hover:text-orange-600 transition-colors">
              Reports
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
              <User className="h-4 w-4 mr-2" />
              Sign In
            </Button>
            <Button size="sm" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
