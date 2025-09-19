"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, FileText, Download, Plus, Trash2 } from "lucide-react"

interface EstimateItem {
  id: string
  description: string
  quantity: number
  unit: string
  unitCost: number
  laborHours: number
  laborRate: number
  wasteFactor: number
  total: number
}

interface ProjectEstimate {
  projectName: string
  projectType: string
  location: string
  estimator: string
  date: string
  items: EstimateItem[]
  subtotal: number
  overhead: number
  profit: number
  tax: number
  total: number
}

export function EstimatingDashboard() {
  const [estimate, setEstimate] = useState<ProjectEstimate>({
    projectName: "",
    projectType: "residential",
    location: "",
    estimator: "",
    date: new Date().toISOString().split("T")[0],
    items: [],
    subtotal: 0,
    overhead: 10,
    profit: 15,
    tax: 8.25,
    total: 0,
  })

  const [newItem, setNewItem] = useState<Partial<EstimateItem>>({
    description: "",
    quantity: 0,
    unit: "sq ft",
    unitCost: 0,
    laborHours: 0,
    laborRate: 45,
    wasteFactor: 10,
  })

  const projectTypes = ["residential", "commercial", "industrial", "renovation", "new-construction"]

  const units = ["sq ft", "linear ft", "cubic yard", "each", "ton", "gallon", "bundle", "sheet", "bag", "roll", "hour"]

  const addEstimateItem = () => {
    if (!newItem.description || !newItem.quantity || !newItem.unitCost) return

    const item: EstimateItem = {
      id: Date.now().toString(),
      description: newItem.description || "",
      quantity: newItem.quantity || 0,
      unit: newItem.unit || "sq ft",
      unitCost: newItem.unitCost || 0,
      laborHours: newItem.laborHours || 0,
      laborRate: newItem.laborRate || 45,
      wasteFactor: newItem.wasteFactor || 10,
      total: 0,
    }

    // Calculate item total with waste factor and labor
    const materialCost = item.quantity * item.unitCost * (1 + item.wasteFactor / 100)
    const laborCost = item.laborHours * item.laborRate
    item.total = materialCost + laborCost

    setEstimate((prev) => ({
      ...prev,
      items: [...prev.items, item],
    }))

    // Reset form
    setNewItem({
      description: "",
      quantity: 0,
      unit: "sq ft",
      unitCost: 0,
      laborHours: 0,
      laborRate: 45,
      wasteFactor: 10,
    })

    calculateTotals([...estimate.items, item])
  }

  const removeItem = (id: string) => {
    const updatedItems = estimate.items.filter((item) => item.id !== id)
    setEstimate((prev) => ({ ...prev, items: updatedItems }))
    calculateTotals(updatedItems)
  }

  const calculateTotals = (items: EstimateItem[]) => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0)
    const overheadAmount = subtotal * (estimate.overhead / 100)
    const profitAmount = (subtotal + overheadAmount) * (estimate.profit / 100)
    const taxAmount = (subtotal + overheadAmount + profitAmount) * (estimate.tax / 100)
    const total = subtotal + overheadAmount + profitAmount + taxAmount

    setEstimate((prev) => ({
      ...prev,
      subtotal,
      total,
    }))
  }

  const generateReport = () => {
    const reportData = {
      ...estimate,
      generatedAt: new Date().toISOString(),
      itemCount: estimate.items.length,
    }

    // In a real app, this would generate a PDF or send to a reporting service
    console.log("Generated Report:", reportData)

    // Create downloadable JSON for now
    const dataStr = JSON.stringify(reportData, null, 2)
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr)

    const exportFileDefaultName = `estimate-${estimate.projectName.replace(/\s+/g, "-")}-${estimate.date}.json`

    const linkElement = document.createElement("a")
    linkElement.setAttribute("href", dataUri)
    linkElement.setAttribute("download", exportFileDefaultName)
    linkElement.click()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-balance mb-2">Construction Estimating</h2>
        <p className="text-muted-foreground">
          Create detailed project estimates with material takeoffs, labor calculations, and cost analysis
        </p>
      </div>

      <Tabs defaultValue="estimate" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="estimate">Project Estimate</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="history">Estimate History</TabsTrigger>
        </TabsList>

        <TabsContent value="estimate" className="space-y-6">
          {/* Project Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Project Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="projectName">Project Name</Label>
                <Input
                  id="projectName"
                  value={estimate.projectName}
                  onChange={(e) => setEstimate((prev) => ({ ...prev, projectName: e.target.value }))}
                  placeholder="Enter project name"
                />
              </div>
              <div>
                <Label htmlFor="projectType">Project Type</Label>
                <Select
                  value={estimate.projectType}
                  onValueChange={(value) => setEstimate((prev) => ({ ...prev, projectType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1).replace("-", " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={estimate.location}
                  onChange={(e) => setEstimate((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="City, State"
                />
              </div>
              <div>
                <Label htmlFor="estimator">Estimator</Label>
                <Input
                  id="estimator"
                  value={estimate.estimator}
                  onChange={(e) => setEstimate((prev) => ({ ...prev, estimator: e.target.value }))}
                  placeholder="Your name"
                />
              </div>
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={estimate.date}
                  onChange={(e) => setEstimate((prev) => ({ ...prev, date: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Add New Item */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Estimate Item
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newItem.description || ""}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Material or work description"
                  />
                </div>
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={newItem.quantity || ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({ ...prev, quantity: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Select
                    value={newItem.unit}
                    onValueChange={(value) => setNewItem((prev) => ({ ...prev, unit: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {units.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="unitCost">Unit Cost ($)</Label>
                  <Input
                    id="unitCost"
                    type="number"
                    step="0.01"
                    value={newItem.unitCost || ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({ ...prev, unitCost: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="laborHours">Labor Hours</Label>
                  <Input
                    id="laborHours"
                    type="number"
                    step="0.1"
                    value={newItem.laborHours || ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({ ...prev, laborHours: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <Label htmlFor="laborRate">Labor Rate ($/hr)</Label>
                  <Input
                    id="laborRate"
                    type="number"
                    step="0.01"
                    value={newItem.laborRate || ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({ ...prev, laborRate: Number.parseFloat(e.target.value) || 45 }))
                    }
                    placeholder="45.00"
                  />
                </div>
                <div>
                  <Label htmlFor="wasteFactor">Waste Factor (%)</Label>
                  <Input
                    id="wasteFactor"
                    type="number"
                    step="0.1"
                    value={newItem.wasteFactor || ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({ ...prev, wasteFactor: Number.parseFloat(e.target.value) || 10 }))
                    }
                    placeholder="10.0"
                  />
                </div>
              </div>

              <Button onClick={addEstimateItem} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Item to Estimate
              </Button>
            </CardContent>
          </Card>

          {/* Estimate Items */}
          {estimate.items.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Estimate Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {estimate.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                        <div className="md:col-span-2">
                          <div className="font-medium">{item.description}</div>
                          <div className="text-sm text-muted-foreground">
                            {item.quantity} {item.unit} × ${item.unitCost.toFixed(2)}
                          </div>
                        </div>
                        <div className="text-sm">
                          <div>
                            Labor: {item.laborHours}h × ${item.laborRate}/hr
                          </div>
                          <div>Waste: {item.wasteFactor}%</div>
                        </div>
                        <div className="text-sm">
                          Material: ${(item.quantity * item.unitCost * (1 + item.wasteFactor / 100)).toFixed(2)}
                        </div>
                        <div className="text-sm">Labor: ${(item.laborHours * item.laborRate).toFixed(2)}</div>
                        <div className="font-bold text-lg">${item.total.toFixed(2)}</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Cost Summary */}
          {estimate.items.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Cost Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="overhead">Overhead (%)</Label>
                    <Input
                      id="overhead"
                      type="number"
                      step="0.1"
                      value={estimate.overhead}
                      onChange={(e) => {
                        const overhead = Number.parseFloat(e.target.value) || 0
                        setEstimate((prev) => ({ ...prev, overhead }))
                        calculateTotals(estimate.items)
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="profit">Profit Margin (%)</Label>
                    <Input
                      id="profit"
                      type="number"
                      step="0.1"
                      value={estimate.profit}
                      onChange={(e) => {
                        const profit = Number.parseFloat(e.target.value) || 0
                        setEstimate((prev) => ({ ...prev, profit }))
                        calculateTotals(estimate.items)
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="tax">Tax Rate (%)</Label>
                    <Input
                      id="tax"
                      type="number"
                      step="0.01"
                      value={estimate.tax}
                      onChange={(e) => {
                        const tax = Number.parseFloat(e.target.value) || 0
                        setEstimate((prev) => ({ ...prev, tax }))
                        calculateTotals(estimate.items)
                      }}
                    />
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${estimate.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Overhead ({estimate.overhead}%):</span>
                    <span>${((estimate.subtotal * estimate.overhead) / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Profit ({estimate.profit}%):</span>
                    <span>
                      $
                      {(
                        ((estimate.subtotal + (estimate.subtotal * estimate.overhead) / 100) * estimate.profit) /
                        100
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax ({estimate.tax}%):</span>
                    <span>
                      $
                      {(
                        ((estimate.subtotal +
                          (estimate.subtotal * estimate.overhead) / 100 +
                          ((estimate.subtotal + (estimate.subtotal * estimate.overhead) / 100) * estimate.profit) /
                            100) *
                          estimate.tax) /
                        100
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xl font-bold border-t pt-2">
                    <span>Total:</span>
                    <span>${estimate.total.toFixed(2)}</span>
                  </div>
                </div>

                <Button onClick={generateReport} className="w-full" size="lg">
                  <Download className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>Estimate Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Residential Framing", items: 15, type: "residential" },
                  { name: "Commercial Concrete", items: 8, type: "commercial" },
                  { name: "Kitchen Renovation", items: 25, type: "renovation" },
                  { name: "Roofing Project", items: 12, type: "residential" },
                  { name: "Electrical Rough-in", items: 18, type: "commercial" },
                  { name: "Flooring Installation", items: 10, type: "residential" },
                ].map((template, index) => (
                  <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-2">{template.name}</h3>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{template.items} items</span>
                        <Badge variant="outline">{template.type}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Recent Estimates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Johnson Residence Addition", date: "2024-01-10", total: 45250.0, status: "approved" },
                  { name: "Office Building Renovation", date: "2024-01-08", total: 125000.0, status: "pending" },
                  { name: "Warehouse Flooring", date: "2024-01-05", total: 32500.0, status: "rejected" },
                ].map((estimate, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">{estimate.name}</div>
                      <div className="text-sm text-muted-foreground">{estimate.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">${estimate.total.toLocaleString()}</div>
                      <Badge
                        variant={
                          estimate.status === "approved"
                            ? "default"
                            : estimate.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {estimate.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
