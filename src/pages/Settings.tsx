import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link2, RefreshCw } from "lucide-react";

const platformConnections = [
  { name: "Shopee", status: "connected", lastSync: "2 minutes ago" },
  { name: "Lazada", status: "connected", lastSync: "5 minutes ago" },
  { name: "TikTok Shop", status: "connected", lastSync: "1 minute ago" },
];

export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-500 to-gray-600 rounded-lg p-8 text-white mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">⚙️ Settings</h1>
          <p className="text-slate-200">Manage your account and integrations</p>
        </div>
      </div>

      <Card className="border-slate-200 bg-gradient-to-br from-slate-50/50 to-gray-50/30">
        <CardHeader>
          <CardTitle className="text-slate-700">🔗 Platform Integrations</CardTitle>
          <CardDescription className="text-slate-600">Connect and manage your e-commerce platforms</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {platformConnections.map((platform) => (
            <div key={platform.name} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-slate-200 flex items-center justify-center">
                  <Link2 className="h-5 w-5 text-slate-700" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{platform.name}</h3>
                    <Badge variant="default" className="bg-green-600 text-white">
                      {platform.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Last synced: {platform.lastSync}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2 border-slate-200 hover:bg-slate-100">
                  <RefreshCw className="h-3 w-3" />
                  Sync Now
                </Button>
                <Button variant="ghost" size="sm" className="hover:bg-slate-100">Configure</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-gray-200 bg-gradient-to-br from-gray-50/50 to-slate-50/30">
        <CardHeader>
          <CardTitle className="text-gray-700">🤖 AI Settings</CardTitle>
          <CardDescription className="text-gray-600">Configure AI predictions and automation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50/50">
              <div>
                <div className="font-medium text-foreground">Demand Forecasting</div>
                <div className="text-sm text-muted-foreground">AI-powered sales predictions</div>
              </div>
              <Button variant="outline" className="border-gray-200 hover:bg-gray-100">Configure</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50/50">
              <div>
                <div className="font-medium text-foreground">Auto Marketing</div>
                <div className="text-sm text-muted-foreground">Automatic campaign generation</div>
              </div>
              <Button variant="outline" className="border-gray-200 hover:bg-gray-100">Configure</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
