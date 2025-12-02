import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, 
  Package, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  Users,
  Zap,
  Shield,
  ArrowRight,
  Search
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BV</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Business VA</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</a>
            <a href="#services" className="text-gray-600 hover:text-gray-900 transition">Services</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">Pricing</a>
          </div>
          <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white" onClick={() => navigate("/login")}>
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge className="w-fit bg-blue-100 text-blue-700 border-blue-200">
              🚀 Smart Business Automation
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your AI-Powered Business Assistant
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Automate inventory management, sales forecasting, and marketing campaigns. Get real-time insights to scale your business faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white gap-2" onClick={() => navigate("/login")}>
                Start Free Trial <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                Watch Demo
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <p className="text-2xl font-bold text-blue-600">45K+</p>
                <p className="text-sm text-gray-600">Active Users</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-teal-600">99.9%</p>
                <p className="text-sm text-gray-600">Uptime</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">24/7</p>
                <p className="text-sm text-gray-600">Support</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-teal-400 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-teal-400 rounded-3xl p-8 text-white shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Package className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Smart Inventory</p>
                    <p className="text-sm text-blue-100">Real-time tracking</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Restock Planner</p>
                    <p className="text-sm text-blue-100">AI predictions</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold">MarketMate</p>
                    <p className="text-sm text-blue-100">Campaign automation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-blue-100">
        <div className="text-center mb-16">
          <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-4">FEATURES</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Tools for Modern Businesses</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage, automate, and scale your business operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Package, title: "Smart Inventory", desc: "Track stock in real-time", color: "from-blue-400 to-blue-600" },
            { icon: TrendingUp, title: "Restock Planning", desc: "AI-powered forecasting", color: "from-teal-400 to-teal-600" },
            { icon: Zap, title: "MarketMate", desc: "Campaign automation", color: "from-orange-400 to-orange-600" },
            { icon: BarChart3, title: "Analytics", desc: "Detailed insights", color: "from-yellow-400 to-yellow-600" },
          ].map((feature, idx) => (
            <Card key={idx} className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardHeader>
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <Badge className="bg-teal-100 text-teal-700 border-teal-200 mb-4">SERVICES</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Solutions</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="bg-gradient-to-br from-blue-500 to-teal-400 rounded-2xl p-12 text-white">
            <h3 className="text-2xl font-bold mb-4">Inventory Management</h3>
            <p className="mb-6 text-blue-100">Real-time tracking and AI-powered insights to optimize your stock levels and reduce waste.</p>
            <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">Learn More</Button>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Real-time Tracking</h4>
                <p className="text-gray-600">Monitor inventory across all platforms</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">AI Predictions</h4>
                <p className="text-gray-600">Forecast demand with machine learning</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Smart Alerts</h4>
                <p className="text-gray-600">Get notified before stock runs out</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 order-2 lg:order-1">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Marketing Automation</h4>
                <p className="text-gray-600">Create campaigns with AI assistance</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Multi-Platform</h4>
                <p className="text-gray-600">Manage Shopee, Lazada, TikTok</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Advanced Analytics</h4>
                <p className="text-gray-600">Track performance metrics in detail</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-teal-500 to-blue-400 rounded-2xl p-12 text-white order-1 lg:order-2">
            <h3 className="text-2xl font-bold mb-4">Marketing Campaigns</h3>
            <p className="mb-6 text-teal-100">Automate your marketing with AI-powered campaign creation and management.</p>
            <Button className="bg-white text-teal-600 hover:bg-teal-50 font-semibold">Explore</Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-blue-100">
        <div className="text-center mb-16">
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 mb-4">PRICING</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Starter", price: "$29", features: ["Up to 100 products", "Basic analytics", "Email support"], bg: "bg-white border-2 border-blue-200" },
            { name: "Professional", price: "$99", features: ["Up to 1000 products", "Advanced analytics", "Priority support", "API access"], bg: "bg-gradient-to-br from-blue-500 to-teal-400 text-white border-0", popular: true },
            { name: "Enterprise", price: "Custom", features: ["Unlimited products", "Custom integrations", "24/7 support", "Dedicated manager"], bg: "bg-white border-2 border-teal-200" },
          ].map((plan, idx) => (
            <Card key={idx} className={`${plan.bg} p-8 shadow-lg hover:shadow-xl transition-all ${plan.popular ? "scale-105" : ""}`}>
              {plan.popular && <Badge className="bg-orange-500 mb-4">Most Popular</Badge>}
              <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? "text-white" : ""}`}>{plan.name}</h3>
              <p className={`text-3xl font-bold mb-6 ${plan.popular ? "text-white" : "text-blue-600"}`}>
                {plan.price} <span className={`text-sm ${plan.popular ? "text-blue-100" : "text-gray-600"}`}>/month</span>
              </p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className={`h-5 w-5 ${plan.popular ? "text-orange-300" : "text-blue-500"}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className={`w-full ${plan.popular ? "bg-white text-blue-600 hover:bg-blue-50" : "border-blue-600 text-blue-600 hover:bg-blue-50"}`} variant={plan.popular ? "default" : "outline"}>
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-blue-600 rounded-3xl p-12 md:p-20 text-white text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already using Business VA to automate and optimize their operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold gap-2" onClick={() => navigate("/login")}>
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-100 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BV</span>
                </div>
                <span className="font-bold text-gray-900">Business VA</span>
              </div>
              <p className="text-gray-600">Your AI-powered business assistant</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Features</a></li>
                <li><a href="#" className="hover:text-blue-600">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-600">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">About</a></li>
                <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                <li><a href="#" className="hover:text-blue-600">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms</a></li>
                <li><a href="#" className="hover:text-blue-600">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
            <p>&copy; 2025 Business VA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
