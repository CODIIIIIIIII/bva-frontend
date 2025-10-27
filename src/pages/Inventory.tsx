import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Plus, ExternalLink } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const inventoryData = [
  { id: 1, name: "Wireless Earbuds Pro", sku: "WEP-001", quantity: 12, platform: "Shopee", status: "critical", expiry: "2025-06-15" },
  { id: 2, name: "Smart Watch Series 5", sku: "SWS-005", quantity: 28, platform: "Lazada", status: "low", expiry: "2025-12-01" },
  { id: 3, name: "USB-C Cable 3-Pack", sku: "UCC-003", quantity: 156, platform: "TikTok", status: "good", expiry: "2026-03-20" },
  { id: 4, name: "Phone Case Premium", sku: "PCP-012", quantity: 89, platform: "Shopee", status: "good", expiry: "2025-09-10" },
  { id: 5, name: "Screen Protector Set", sku: "SPS-008", quantity: 45, platform: "Lazada", status: "medium", expiry: "2025-11-05" },
  { id: 6, name: "Power Bank 20000mAh", sku: "PBK-020", quantity: 34, platform: "TikTok", status: "medium", expiry: "2026-01-18" },
  { id: 7, name: "Bluetooth Speaker Mini", sku: "BSM-004", quantity: 8, platform: "Shopee", status: "critical", expiry: "2025-07-22" },
  { id: 8, name: "Laptop Stand Aluminum", sku: "LSA-006", quantity: 67, platform: "Lazada", status: "good", expiry: "2026-04-30" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "critical":
      return "destructive";
    case "low":
      return "outline";
    case "medium":
      return "secondary";
    case "good":
      return "default";
    default:
      return "secondary";
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case "Shopee":
      return "bg-orange-500/10 text-orange-700 border-orange-200";
    case "Lazada":
      return "bg-blue-500/10 text-blue-700 border-blue-200";
    case "TikTok":
      return "bg-pink-500/10 text-pink-700 border-pink-200";
    default:
      return "bg-gray-500/10 text-gray-700 border-gray-200";
  }
};

export default function Inventory() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Smart Inventory</h1>
          <p className="text-muted-foreground">Manage and track your products across all platforms</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search products by name or SKU..." className="pl-10" />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{item.sku}</TableCell>
                  <TableCell>
                    <span className={`font-semibold ${
                      item.quantity < 20 ? "text-destructive" :
                      item.quantity < 50 ? "text-warning" :
                      "text-success"
                    }`}>
                      {item.quantity}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getPlatformColor(item.platform)}>
                      {item.platform}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.expiry}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">347</div>
            <p className="text-xs text-muted-foreground mt-1">Across all platforms</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">23</div>
            <p className="text-xs text-muted-foreground mt-1">Need restock soon</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">8</div>
            <p className="text-xs text-muted-foreground mt-1">Within 30 days</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
