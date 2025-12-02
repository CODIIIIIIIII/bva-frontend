import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, Calendar } from "lucide-react";

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg p-8 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">📊 Analytics & Reports</h1>
            <p className="text-indigo-100">Track performance, insights, and comprehensive metrics</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-white/10 hover:bg-white/20 border-white/20 text-white">
              <Calendar className="h-4 w-4" />
              Date Range
            </Button>
            <Button className="gap-2 bg-white text-indigo-600 hover:bg-indigo-50">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-indigo-200 bg-indigo-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-indigo-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₱2,345,678</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +18.2% vs last period
            </p>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-600">Profit Margin</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">32.4%</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.1% improvement
            </p>
          </CardContent>
        </Card>

        <Card className="border-cyan-200 bg-cyan-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-cyan-600">Stock Turnover</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4.2x</div>
            <p className="text-xs text-muted-foreground mt-1">Average turnover rate</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-indigo-100 bg-gradient-to-b from-indigo-50/50 to-blue-50/30">
        <CardHeader>
          <CardTitle className="text-indigo-700">📋 Report Generation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-indigo-50 border-indigo-200 hover:border-indigo-300">
              <div className="font-semibold mb-1 text-foreground">Sales Summary Report</div>
              <div className="text-xs text-muted-foreground text-left">Comprehensive sales analysis across all platforms</div>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-blue-50 border-blue-200 hover:border-blue-300">
              <div className="font-semibold mb-1 text-foreground">Profit Analysis Report</div>
              <div className="text-xs text-muted-foreground text-left">Detailed profit margins and cost analysis</div>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-cyan-50 border-cyan-200 hover:border-cyan-300">
              <div className="font-semibold mb-1 text-foreground">Stock Turnover Report</div>
              <div className="text-xs text-muted-foreground text-left">Inventory movement and turnover metrics</div>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-indigo-50 border-indigo-200 hover:border-indigo-300">
              <div className="font-semibold mb-1 text-foreground">Platform Comparison</div>
              <div className="text-xs text-muted-foreground text-left">Performance comparison across Shopee, Lazada, TikTok</div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
