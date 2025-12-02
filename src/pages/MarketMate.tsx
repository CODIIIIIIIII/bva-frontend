import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Sparkles, Calendar, Eye, TrendingUp } from "lucide-react";

const adCampaigns = [
  {
    id: 1,
    title: "Flash Sale - Wireless Earbuds",
    type: "Limited Offer",
    platform: "Shopee",
    status: "scheduled",
    scheduledDate: "2025-11-01 10:00 AM",
    caption: "🎧 FLASH SALE ALERT! Premium Wireless Earbuds Pro now 40% OFF! Crystal clear sound, 24hr battery life. Limited stocks - grab yours now! #ShopeeFinds #TechDeals #WirelessEarbuds",
    engagement: { views: 0, clicks: 0 }
  },
  {
    id: 2,
    title: "Payday Sale - Smart Watch",
    type: "Payday Promo",
    platform: "Lazada",
    status: "published",
    scheduledDate: "2025-10-28 09:00 AM",
    caption: "💰 PAYDAY TREAT! Smart Watch Series 5 - Track your fitness goals in style. FREE shipping + extra 15% off this payday weekend! Limited time only! #PaydaySale #SmartWatch #FitnessGoals",
    engagement: { views: 2450, clicks: 342 }
  },
  {
    id: 3,
    title: "Trending Product - Phone Accessories",
    type: "Viral Content",
    platform: "TikTok",
    status: "draft",
    scheduledDate: null,
    caption: "📱 Must-have phone accessories that went viral! Premium cases + screen protectors + fast charging cables. Bundle deal - Save 50%! Tag a friend who needs this! #TikTokMadeMeBuyIt #PhoneAccessories #ViralProducts",
    engagement: { views: 0, clicks: 0 }
  },
  {
    id: 4,
    title: "New Arrival - Power Banks",
    type: "Product Launch",
    platform: "Shopee",
    status: "published",
    scheduledDate: "2025-10-27 02:00 PM",
    caption: "🔋 NEW ARRIVAL! 20000mAh Power Bank - Never run out of battery again! Fast charging, compact design, perfect for travel. Limited launch promo - 30% OFF first 100 orders! #NewArrival #PowerBank #TravelEssentials",
    engagement: { views: 1890, clicks: 267 }
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "published":
      return "default";
    case "scheduled":
      return "secondary";
    case "draft":
      return "outline";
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

export default function MarketMate() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg p-8 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">🎯 MarketMate</h1>
            <p className="text-orange-100">AI-powered marketing automation for your products</p>
          </div>
          <Button className="gap-2 bg-white text-orange-600 hover:bg-orange-50">
            <Sparkles className="h-4 w-4" />
            Generate New Campaign
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-orange-200 bg-orange-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-600">Total Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-1">Active across platforms</p>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-600">Total Reach</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">45.2K</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +32% this week
            </p>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-600">Engagement Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">14.8%</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              Above average
            </p>
          </CardContent>
        </Card>

        <Card className="border-yellow-200 bg-yellow-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">Scheduled Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-xs text-muted-foreground mt-1">Next 7 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Playbooks */}
      <Card className="border-orange-100 bg-gradient-to-br from-orange-50/50 to-amber-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-700">
            <Sparkles className="h-5 w-5" />
            ✨ AI Campaign Playbooks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-orange-50 border-orange-200 hover:border-orange-300">
              <Megaphone className="h-5 w-5 mb-2 text-orange-600" />
              <div className="font-semibold mb-1 text-foreground">Flash Sale</div>
              <div className="text-xs text-muted-foreground text-left">Create urgency with limited-time offers</div>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-amber-50 border-amber-200 hover:border-amber-300">
              <Calendar className="h-5 w-5 mb-2 text-amber-600" />
              <div className="font-semibold mb-1 text-foreground">Payday Promo</div>
              <div className="text-xs text-muted-foreground text-left">Target 15th & 30th with special deals</div>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-orange-50 border-orange-200 hover:border-orange-300">
              <TrendingUp className="h-5 w-5 mb-2 text-orange-600" />
              <div className="font-semibold mb-1 text-foreground">Trending Product</div>
              <div className="text-xs text-muted-foreground text-left">Leverage viral products and trends</div>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4 hover:bg-yellow-50 border-yellow-200 hover:border-yellow-300">
              <Eye className="h-5 w-5 mb-2 text-yellow-600" />
              <div className="font-semibold mb-1 text-foreground">New Arrival</div>
              <div className="text-xs text-muted-foreground text-left">Announce new products with impact</div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Campaign List */}
      <Card className="border-orange-100 bg-gradient-to-b from-white to-orange-50/20">
        <CardHeader>
          <CardTitle className="text-orange-700">📋 Your Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {adCampaigns.map((campaign) => (
              <div key={campaign.id} className="p-4 rounded-lg border border-orange-100 bg-white hover:shadow-md transition-smooth hover:border-orange-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{campaign.title}</h3>
                      <Badge variant={getStatusColor(campaign.status)} className={campaign.status === 'published' ? 'bg-green-600' : ''}>
                        {campaign.status}
                      </Badge>
                      <Badge variant="outline" className={getPlatformColor(campaign.platform)}>
                        {campaign.platform}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{campaign.type}</p>
                  </div>
                </div>

                <div className="mb-3 p-3 rounded bg-orange-50/50 text-sm border border-orange-100">
                  {campaign.caption}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    {campaign.scheduledDate && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {campaign.scheduledDate}
                      </span>
                    )}
                    {campaign.status === "published" && (
                      <>
                        <span>Views: <strong className="text-foreground">{campaign.engagement.views.toLocaleString()}</strong></span>
                        <span>Clicks: <strong className="text-foreground">{campaign.engagement.clicks.toLocaleString()}</strong></span>
                      </>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {campaign.status === "draft" && (
                      <>
                        <Button variant="outline" size="sm" className="border-orange-200 hover:bg-orange-50">Edit</Button>
                        <Button size="sm" className="bg-orange-600 hover:bg-orange-700">Schedule</Button>
                      </>
                    )}
                    {campaign.status === "scheduled" && (
                      <>
                        <Button variant="outline" size="sm" className="border-orange-200 hover:bg-orange-50">Reschedule</Button>
                        <Button variant="destructive" size="sm">Cancel</Button>
                      </>
                    )}
                    {campaign.status === "published" && (
                      <Button variant="outline" size="sm" className="border-orange-200 hover:bg-orange-50">View Analytics</Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
