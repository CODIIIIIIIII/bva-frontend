import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Package, AlertCircle, DollarSign, ShoppingCart } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const salesData = [
  { month: "Jan", shopee: 4500, lazada: 3200, tiktok: 2100 },
  { month: "Feb", shopee: 5200, lazada: 3800, tiktok: 2800 },
  { month: "Mar", shopee: 4800, lazada: 4100, tiktok: 3200 },
  { month: "Apr", shopee: 6100, lazada: 4500, tiktok: 3800 },
  { month: "May", shopee: 7200, lazada: 5200, tiktok: 4500 },
  { month: "Jun", shopee: 8100, lazada: 5800, tiktok: 5200 },
];

const topProducts = [
  { name: "Wireless Earbuds Pro", sales: 1234, platform: "Shopee", trend: "up" },
  { name: "Smart Watch Series 5", sales: 987, platform: "Lazada", trend: "up" },
  { name: "USB-C Cable 3-Pack", sales: 856, platform: "TikTok", trend: "down" },
  { name: "Phone Case Premium", sales: 743, platform: "Shopee", trend: "up" },
  { name: "Screen Protector Set", sales: 621, platform: "Lazada", trend: "up" },
];

const stockAlerts = [
  { product: "Wireless Earbuds Pro", stock: 12, status: "critical" },
  { product: "Smart Watch Series 5", stock: 28, status: "low" },
  { product: "Power Bank 20000mAh", stock: 45, status: "medium" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-8 text-white mb-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">👋 Welcome Back! Dashboard</h1>
          <p className="text-blue-100">Overview of your multi-platform business performance</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-blue-600">Total Sales</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₱2,345,678</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +18.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-cyan-200 bg-cyan-50/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-cyan-600">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-cyan-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4,892</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-indigo-200 bg-indigo-50/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-indigo-600">Active Products</CardTitle>
            <Package className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">347</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              -3 from last week
            </p>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-orange-600">Stock Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">23</div>
            <p className="text-xs text-muted-foreground mt-1">
              Items need attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-blue-100 bg-gradient-to-br from-white to-blue-50/20">
          <CardHeader>
            <CardTitle className="text-blue-700">📊 Platform Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Bar dataKey="shopee" fill="hsl(var(--chart-1))" name="Shopee" />
                <Bar dataKey="lazada" fill="hsl(var(--chart-2))" name="Lazada" />
                <Bar dataKey="tiktok" fill="hsl(var(--chart-3))" name="TikTok" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-cyan-100 bg-gradient-to-br from-white to-cyan-50/20">
          <CardHeader>
            <CardTitle className="text-cyan-700">📈 Sales Trend (6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Line type="monotone" dataKey="shopee" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Shopee" />
                <Line type="monotone" dataKey="lazada" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Lazada" />
                <Line type="monotone" dataKey="tiktok" stroke="hsl(var(--chart-3))" strokeWidth={2} name="TikTok" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tables */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.platform}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{product.sales}</span>
                    {product.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-success" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stockAlerts.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.product}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.status === "critical" && "Critical - Restock Now"}
                      {item.status === "low" && "Low Stock"}
                      {item.status === "medium" && "Monitor"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{item.stock}</span>
                    <AlertCircle className={`h-4 w-4 ${
                      item.status === "critical" ? "text-destructive" :
                      item.status === "low" ? "text-warning" :
                      "text-muted-foreground"
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
