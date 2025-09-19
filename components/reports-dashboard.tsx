"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { FileText, Download, BarChart3, Building2 } from "lucide-react"

interface ReportData {
  reportType: string
  projectName: string
  contractor: string
  client: string
  reportDate: string
  projectStartDate: string
  projectEndDate: string
  totalBudget: number
  actualCost: number
  laborCost: number
  materialCost: number
  equipmentCost: number
  overheadCost: number
  profitMargin: number
  completionPercentage: number
  notes: string
  includeSections: {
    executiveSummary: boolean
    costBreakdown: boolean
    scheduleAnalysis: boolean
    materialUsage: boolean
    laborAnalysis: boolean
    riskAssessment: boolean
    recommendations: boolean
  }
}

export function ReportsDashboard() {
  const [reportData, setReportData] = useState<ReportData>({
    reportType: "progress",
    projectName: "",
    contractor: "",
    client: "",
    reportDate: new Date().toISOString().split("T")[0],
    projectStartDate: "",
    projectEndDate: "",
    totalBudget: 0,
    actualCost: 0,
    laborCost: 0,
    materialCost: 0,
    equipmentCost: 0,
    overheadCost: 0,
    profitMargin: 15,
    completionPercentage: 0,
    notes: "",
    includeSections: {
      executiveSummary: true,
      costBreakdown: true,
      scheduleAnalysis: true,
      materialUsage: true,
      laborAnalysis: true,
      riskAssessment: false,
      recommendations: true,
    },
  })

  const reportTypes = [
    { value: "progress", label: "Progress Report" },
    { value: "cost", label: "Cost Analysis Report" },
    { value: "completion", label: "Project Completion Report" },
    { value: "variance", label: "Budget Variance Report" },
    { value: "material", label: "Material Usage Report" },
    { value: "labor", label: "Labor Analysis Report" },
  ]

  const generateReport = () => {
    const report = {
      ...reportData,
      generatedAt: new Date().toISOString(),
      costVariance: reportData.actualCost - reportData.totalBudget,
      costVariancePercentage:
        reportData.totalBudget > 0
          ? ((reportData.actualCost - reportData.totalBudget) / reportData.totalBudget) * 100
          : 0,
      scheduleStatus: getScheduleStatus(),
      profitAmount: reportData.actualCost * (reportData.profitMargin / 100),
    }

    // In a real app, this would generate a PDF report
    console.log("Generated Report:", report)

    // Create downloadable JSON for now
    const dataStr = JSON.stringify(report, null, 2)
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr)

    const exportFileDefaultName = `${reportData.reportType}-report-${reportData.projectName.replace(/\s+/g, "-")}-${reportData.reportDate}.json`

    const linkElement = document.createElement("a")
    linkElement.setAttribute("href", dataUri)
    linkElement.setAttribute("download", exportFileDefaultName)
    linkElement.click()
  }

  const getScheduleStatus = () => {
    const today = new Date()
    const startDate = new Date(reportData.projectStartDate)
    const endDate = new Date(reportData.projectEndDate)

    if (today < startDate) return "Not Started"
    if (today > endDate) return "Overdue"

    const totalDays = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24)
    const elapsedDays = (today.getTime() - startDate.getTime()) / (1000 * 3600 * 24)
    const expectedProgress = (elapsedDays / totalDays) * 100

    if (reportData.completionPercentage >= expectedProgress) return "On Schedule"
    return "Behind Schedule"
  }

  const updateIncludeSection = (section: keyof typeof reportData.includeSections, checked: boolean) => {
    setReportData((prev) => ({
      ...prev,
      includeSections: {
        ...prev.includeSections,
        [section]: checked,
      },
    }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-balance mb-2">Project Reports</h2>
        <p className="text-muted-foreground">
          Generate comprehensive project reports with cost analysis, progress tracking, and performance metrics
        </p>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="create">Create Report</TabsTrigger>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="history">Report History</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          {/* Report Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Report Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="reportType">Report Type</Label>
                  <Select
                    value={reportData.reportType}
                    onValueChange={(value) => setReportData((prev) => ({ ...prev, reportType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="reportDate">Report Date</Label>
                  <Input
                    id="reportDate"
                    type="date"
                    value={reportData.reportDate}
                    onChange={(e) => setReportData((prev) => ({ ...prev, reportDate: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Project Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="projectName">Project Name</Label>
                  <Input
                    id="projectName"
                    value={reportData.projectName}
                    onChange={(e) => setReportData((prev) => ({ ...prev, projectName: e.target.value }))}
                    placeholder="Enter project name"
                  />
                </div>
                <div>
                  <Label htmlFor="contractor">Contractor</Label>
                  <Input
                    id="contractor"
                    value={reportData.contractor}
                    onChange={(e) => setReportData((prev) => ({ ...prev, contractor: e.target.value }))}
                    placeholder="Contractor name"
                  />
                </div>
                <div>
                  <Label htmlFor="client">Client</Label>
                  <Input
                    id="client"
                    value={reportData.client}
                    onChange={(e) => setReportData((prev) => ({ ...prev, client: e.target.value }))}
                    placeholder="Client name"
                  />
                </div>
                <div>
                  <Label htmlFor="completionPercentage">Completion %</Label>
                  <Input
                    id="completionPercentage"
                    type="number"
                    min="0"
                    max="100"
                    value={reportData.completionPercentage}
                    onChange={(e) =>
                      setReportData((prev) => ({
                        ...prev,
                        completionPercentage: Number.parseFloat(e.target.value) || 0,
                      }))
                    }
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="projectStartDate">Project Start Date</Label>
                  <Input
                    id="projectStartDate"
                    type="date"
                    value={reportData.projectStartDate}
                    onChange={(e) => setReportData((prev) => ({ ...prev, projectStartDate: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="projectEndDate">Project End Date</Label>
                  <Input
                    id="projectEndDate"
                    type="date"
                    value={reportData.projectEndDate}
                    onChange={(e) => setReportData((prev) => ({ ...prev, projectEndDate: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Financial Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="totalBudget">Total Budget ($)</Label>
                  <Input
                    id="totalBudget"
                    type="number"
                    step="0.01"
                    value={reportData.totalBudget}
                    onChange={(e) =>
                      setReportData((prev) => ({ ...prev, totalBudget: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="actualCost">Actual Cost ($)</Label>
                  <Input
                    id="actualCost"
                    type="number"
                    step="0.01"
                    value={reportData.actualCost}
                    onChange={(e) =>
                      setReportData((prev) => ({ ...prev, actualCost: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="profitMargin">Profit Margin (%)</Label>
                  <Input
                    id="profitMargin"
                    type="number"
                    step="0.1"
                    value={reportData.profitMargin}
                    onChange={(e) =>
                      setReportData((prev) => ({ ...prev, profitMargin: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="15.0"
                  />
                </div>
                <div>
                  <Label htmlFor="laborCost">Labor Cost ($)</Label>
                  <Input
                    id="laborCost"
                    type="number"
                    step="0.01"
                    value={reportData.laborCost}
                    onChange={(e) =>
                      setReportData((prev) => ({ ...prev, laborCost: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="materialCost">Material Cost ($)</Label>
                  <Input
                    id="materialCost"
                    type="number"
                    step="0.01"
                    value={reportData.materialCost}
                    onChange={(e) =>
                      setReportData((prev) => ({ ...prev, materialCost: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="equipmentCost">Equipment Cost ($)</Label>
                  <Input
                    id="equipmentCost"
                    type="number"
                    step="0.01"
                    value={reportData.equipmentCost}
                    onChange={(e) =>
                      setReportData((prev) => ({ ...prev, equipmentCost: Number.parseFloat(e.target.value) || 0 }))
                    }
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Cost Summary */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Budget vs Actual:</span>
                  <span className={reportData.actualCost > reportData.totalBudget ? "text-red-600" : "text-green-600"}>
                    ${(reportData.actualCost - reportData.totalBudget).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Variance %:</span>
                  <span className={reportData.actualCost > reportData.totalBudget ? "text-red-600" : "text-green-600"}>
                    {reportData.totalBudget > 0
                      ? (((reportData.actualCost - reportData.totalBudget) / reportData.totalBudget) * 100).toFixed(1)
                      : 0}
                    %
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Schedule Status:</span>
                  <Badge variant={getScheduleStatus() === "On Schedule" ? "default" : "destructive"}>
                    {getScheduleStatus()}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Sections */}
          <Card>
            <CardHeader>
              <CardTitle>Include Report Sections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(reportData.includeSections).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={value}
                      onCheckedChange={(checked) =>
                        updateIncludeSection(key as keyof typeof reportData.includeSections, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={key}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={reportData.notes}
                onChange={(e) => setReportData((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Add any additional notes, observations, or recommendations..."
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Generate Report */}
          <Card>
            <CardContent className="pt-6">
              <Button onClick={generateReport} className="w-full" size="lg">
                <Download className="h-4 w-4 mr-2" />
                Generate {reportTypes.find((t) => t.value === reportData.reportType)?.label}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportTypes.map((template) => (
                  <Card key={template.value} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-2">{template.label}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Pre-configured template for {template.label.toLowerCase()}
                      </p>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Use Template
                      </Button>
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
              <CardTitle>Recent Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Johnson Residence - Progress Report",
                    date: "2024-01-15",
                    type: "Progress",
                    status: "completed",
                  },
                  {
                    name: "Office Building - Cost Analysis",
                    date: "2024-01-12",
                    type: "Cost Analysis",
                    status: "completed",
                  },
                  {
                    name: "Warehouse Project - Material Usage",
                    date: "2024-01-10",
                    type: "Material Usage",
                    status: "completed",
                  },
                  {
                    name: "Shopping Center - Variance Report",
                    date: "2024-01-08",
                    type: "Budget Variance",
                    status: "completed",
                  },
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">{report.name}</div>
                      <div className="text-sm text-muted-foreground">{report.date}</div>
                    </div>
                    <div className="text-right flex items-center gap-2">
                      <Badge variant="outline">{report.type}</Badge>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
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
