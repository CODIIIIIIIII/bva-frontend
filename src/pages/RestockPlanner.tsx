import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calendar, Package, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts";

const forecastData = [
  { date: "Week 1", actual: 1200, predicted: null, restock: null },
  { date: "Week 2", actual: 1450, predicted: null, restock: null },
  { date: "Week 3", actual: 1300, predicted: null, restock: null },
  { date: "Week 4", actual: 1650, predicted: null, restock: null },
  { date: "Week 5", actual: null, predicted: 1800, restock: 2000 },
  { date: "Week 6", actual: null, predicted: 1950, restock: 2000 },
  { date: "Week 7", actual: null, predicted: 2100, restock: 2000 },
  { date: "Week 8", actual: null, predicted: 1850, restock: 2000 },
];

const restockRecommendations = [
  {
    product: "Wireless Earbuds Pro",
    currentStock: 12,
    recommendedRestock: 200,
    confidence: 92,
    reason: "High demand + payday season approaching",
    priority: "critical"
  },
  {
    product: "Smart Watch Series 5",
    currentStock: 28,
    recommendedRestock: 150,
    confidence: 88,
    reason: "Trending on TikTok + holiday season",
    priority: "high"
  },
  {
    product: "Power Bank 20000mAh",
    currentStock: 34,
    recommendedRestock: 100,
    confidence: 85,
    reason: "Consistent sales + summer travel season",
    priority: "medium"
  },
  {
    product: "Bluetooth Speaker Mini",
    currentStock: 8,
    recommendedRestock: 120,
    confidence: 90,
    reason: "Critical stock + high conversion rate",
    priority: "critical"
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "critical":
      return "destructive";
    case "high":
      return "outline";
    case "medium":
      return "secondary";
    default:
      return "default";
  }
};

export default function RestockPlanner() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Restock Planner</h1>
          <p className="text-muted-foreground">AI-powered demand forecasting and inventory planning</p>
        </div>
        <Button className="gap-2 gradient-primary text-white border-0">
          <Sparkles className="h-4 w-4" />
          Generate Restock Plan
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="stat-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Predicted Demand</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7,845 units</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +24% vs last period
            </p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Restock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground mt-1">Products need restocking</p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Est. Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱458,920</div>
            <p className="text-xs text-muted-foreground mt-1">Total restock cost</p>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Confidence Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">89%</div>
            <p className="text-xs text-muted-foreground mt-1">AI prediction accuracy</p>
          </CardContent>
        </Card>
      </div>

      {/* Forecast Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Sales Forecast & Restock Levels
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
              <Legend />
              <ReferenceLine x="Week 4" stroke="hsl(var(--border))" strokeDasharray="3 3" />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="hsl(var(--chart-1))" 
                strokeWidth={2} 
                name="Actual Sales"
                dot={{ fill: 'hsl(var(--chart-1))' }}
              />
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="hsl(var(--chart-2))" 
                strokeWidth={2} 
                strokeDasharray="5 5"
                name="Predicted Demand"
                dot={{ fill: 'hsl(var(--chart-2))' }}
              />
              <Line 
                type="monotone" 
                dataKey="restock" 
                stroke="hsl(var(--success))" 
                strokeWidth={2} 
                name="Recommended Stock"
                dot={{ fill: 'hsl(var(--success))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Restock Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Restock Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {restockRecommendations.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border bg-card hover:shadow-md transition-smooth">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{item.product}</h3>
                    <Badge variant={getPriorityColor(item.priority)}>
                      {item.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.reason}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Current: <strong className="text-foreground">{item.currentStock} units</strong></span>
                    <span>•</span>
                    <span>Restock: <strong className="text-success">{item.recommendedRestock} units</strong></span>
                    <span>•</span>
                    <span>Confidence: <strong className="text-primary">{item.confidence}%</strong></span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">View Details</Button>
                  <Button>Approve</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Context Factors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Context Factors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="text-sm font-medium text-primary mb-1">Payday Season</div>
              <div className="text-xs text-muted-foreground">15th & 30th approaching - expect +30% sales</div>
            </div>
            <div className="p-3 rounded-lg bg-success/10 border border-success/20">
              <div className="text-sm font-medium text-success mb-1">Holiday Season</div>
              <div className="text-xs text-muted-foreground">Q4 shopping season - high demand period</div>
            </div>
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <div className="text-sm font-medium text-warning mb-1">Summer Travel</div>
              <div className="text-xs text-muted-foreground">Travel accessories trending +45%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
