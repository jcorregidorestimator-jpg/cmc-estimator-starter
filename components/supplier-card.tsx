"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Users, Calendar, ExternalLink, Shield } from "lucide-react"
import type { Supplier } from "@/lib/suppliers-data"

interface SupplierCardProps {
  supplier: Supplier
}

export function SupplierCard({ supplier }: SupplierCardProps) {
  const handleVisitWebsite = () => {
    window.open(supplier.website, "_blank", "noopener,noreferrer")
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg text-balance">{supplier.name}</h3>
              {supplier.verified && <Shield className="h-4 w-4 text-primary" />}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{supplier.rating}</span>
              <span>({supplier.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>
                {supplier.location.city}, {supplier.location.state}
              </span>
            </div>
          </div>
          <Badge
            variant={
              supplier.priceRange === "Premium"
                ? "default"
                : supplier.priceRange === "Mid-Range"
                  ? "secondary"
                  : "outline"
            }
          >
            {supplier.priceRange}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground text-pretty">{supplier.description}</p>

        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-medium mb-2">Categories</h4>
            <div className="flex flex-wrap gap-1">
              {supplier.categories.slice(0, 3).map((category) => (
                <Badge key={category} variant="outline" className="text-xs">
                  {category}
                </Badge>
              ))}
              {supplier.categories.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{supplier.categories.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Est. {supplier.established}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{supplier.employeeCount}</span>
            </div>
          </div>

          {supplier.specialties.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-1">Specialties</h4>
              <p className="text-xs text-muted-foreground">{supplier.specialties.join(", ")}</p>
            </div>
          )}

          <div className="pt-2">
            <Button onClick={handleVisitWebsite} className="w-full" size="sm">
              <ExternalLink className="h-4 w-4 mr-2" />
              Visit Website
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
