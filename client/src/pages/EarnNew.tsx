import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { 
  Search, 
  Filter, 
  Coins, 
  TrendingUp,
  ArrowRight,
  Gift,
  Play,
  Wallet,
  Calendar
} from "lucide-react";

interface Store {
  id: string;
  name: string;
  logo: string;
  cashbackRate: string;
  category: string;
  website: string;
  featured?: boolean;
  cardBoost?: boolean;
}

const featuredStores: Store[] = [
  { id: "nike", name: "Nike", logo: "N", cashbackRate: "Up to 5%", category: "Fashion", website: "https://nike.com", featured: true },
  { id: "ebay", name: "eBay", logo: "e", cashbackRate: "Up to 1%", category: "Shopping", website: "https://ebay.com", featured: true },
  { id: "adidas", name: "Adidas", logo: "A", cashbackRate: "Up to 5%", category: "Fashion", website: "https://adidas.com" },
  { id: "cvs", name: "CVS", logo: "C", cashbackRate: "2% back", category: "Health", website: "https://cvs.com", cardBoost: true },
  { id: "faherty", name: "Faherty", logo: "F", cashbackRate: "3% back", category: "Fashion", website: "https://fahertybrand.com", cardBoost: true },
  { id: "allbirds", name: "Allbirds", logo: "A", cashbackRate: "4% back", category: "Fashion", website: "https://allbirds.com", cardBoost: true },
  { id: "ace", name: "Ace Hardware", logo: "A", cashbackRate: "Up to 2.5%", category: "Home", website: "https://acehardware.com" },
  { id: "alo", name: "Alo Yoga", logo: "A", cashbackRate: "Up to 7.5%", category: "Fitness", website: "https://aloyoga.com" },
  { id: "coinbase", name: "Coinbase", logo: "C", cashbackRate: "Up to $25", category: "Crypto", website: "https://coinbase.com" },
  { id: "udemy", name: "Udemy", logo: "U", cashbackRate: "Up to 16%", category: "Education", website: "https://udemy.com" },
  { id: "instacart", name: "Instacart", logo: "I", cashbackRate: "Up to 5%", category: "Groceries", website: "https://instacart.com" },
  { id: "groupon", name: "Groupon", logo: "G", cashbackRate: "Up to 8%", category: "Deals", website: "https://groupon.com" },
  { id: "booking", name: "Booking.com", logo: "B", cashbackRate: "Up to 6%", category: "Travel", website: "https://booking.com" },
  { id: "chewy", name: "Chewy", logo: "C", cashbackRate: "Up to 4%", category: "Pet Supplies", website: "https://chewy.com" },
  { id: "everlane", name: "Everlane", logo: "E", cashbackRate: "Up to 8%", category: "Fashion", website: "https://everlane.com" },
];

const categories = [
  "Travel", "Clothing", "Pet Supplies", "Health & Beauty", 
  "mattress", "education", "software", "home essentials"
];

export default function EarnNew() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const { data: userStats } = useQuery({
    queryKey: ['/api/user/stats'],
    retry: false,
  });

  const filteredStores = featuredStores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || store.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const handleEarnClick = (store: Store) => {
    if (!isAuthenticated) {
      window.location.href = '/api/login';
      return;
    }
    // Open store website in new tab
    window.open(store.website, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Mobile Hero Section */}
      <div className="lg:hidden">
        <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-purple-500/20 dark:from-primary/30 dark:via-primary/20 dark:to-purple-500/30 px-4 py-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              Get up to 30% back in rewards at 25,000+ stores.
            </h1>
          </div>
          
          {/* Mobile Phone Mockup */}
          <div className="max-w-sm mx-auto">
            <div className="bg-white dark:bg-card rounded-3xl p-6 shadow-2xl">
              {/* Top Bar */}
              <div className="flex items-center justify-between mb-6">
                <Button size="sm" className="bg-primary text-white rounded-full px-4">
                  Get $5
                </Button>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">bitback</div>
                </div>
                <div className="text-lg font-bold">$3.7K</div>
              </div>

              {/* Daily Stack */}
              <div className="bg-green-400 rounded-xl p-4 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coins className="h-5 w-5 text-green-800" />
                  <span className="font-semibold text-green-800">Get your daily stack!</span>
                </div>
                <ArrowRight className="h-5 w-5 text-green-800" />
              </div>

              {/* Arcade Section (Mobile specific) */}
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-800 rounded-xl p-4 mb-6 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <div className="text-sm mb-2">BitBack Arcade</div>
                  <div className="font-semibold mb-3">Earn rewards playing your favorite games!</div>
                  <Button size="sm" className="bg-yellow-500 hover:bg-yellow-400 text-black rounded-full font-semibold">
                    <Play className="h-4 w-4 mr-1" />
                    Play Now
                  </Button>
                </div>
                <div className="absolute -right-4 -top-2">
                  <div className="text-4xl">🎮</div>
                </div>
              </div>

              {/* Search */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search Categories & Stores"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-12"
                />
                <Button size="sm" className="absolute right-1 top-1 h-8 w-8 p-0">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>

              {/* Categories */}
              <div className="flex gap-2 mb-6 overflow-x-auto">
                {categories.slice(0, 4).map((category) => (
                  <Button
                    key={category}
                    variant="outline"
                    size="sm"
                    className="whitespace-nowrap rounded-full"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Card Boosts */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Card Boosts</h3>
                  <Button variant="ghost" size="sm" className="text-primary">SEE ALL</Button>
                </div>
                <div className="text-sm text-muted-foreground mb-3">Shop in-store with a linked debit or credit card</div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-red-600 dark:bg-red-700 rounded-lg p-3 text-white text-center">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-red-600 font-bold text-sm">C</span>
                    </div>
                    <div className="text-xs font-semibold">CVS</div>
                    <div className="text-xs">2% back</div>
                  </div>
                  <div className="bg-blue-800 dark:bg-blue-900 rounded-lg p-3 text-white text-center">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-blue-800 font-bold text-sm">F</span>
                    </div>
                    <div className="text-xs font-semibold">Faherty</div>
                    <div className="text-xs">3% back</div>
                  </div>
                  <div className="bg-black rounded-lg p-3 text-white text-center">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-black font-bold text-sm">A</span>
                    </div>
                    <div className="text-xs font-semibold">Allbirds</div>
                    <div className="text-xs">4% back</div>
                  </div>
                </div>
              </div>

              {/* Online Offers */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Online Offers</h3>
                  <Button variant="ghost" size="sm" className="text-primary">SEE ALL</Button>
                </div>
                <div className="text-sm text-muted-foreground mb-3">Shop online from the BitBack app</div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">N</span>
                      </div>
                      <div>
                        <div className="font-semibold">Nike</div>
                        <div className="text-sm text-primary">Up to 5%</div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                      onClick={() => handleEarnClick(featuredStores[0])}
                    >
                      Earn
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">e</span>
                      </div>
                      <div>
                        <div className="font-semibold">eBay</div>
                        <div className="text-sm text-primary">Up to 1%</div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                      onClick={() => handleEarnClick(featuredStores[1])}
                    >
                      Earn
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Hero Section */}
      <div className="hidden lg:block bg-gradient-to-br from-primary/20 via-primary/10 to-purple-500/20 dark:from-primary/30 dark:via-primary/20 dark:to-purple-500/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-8">
            Earn from 25,000+ stores.
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Desktop Layout - Only version shown */}
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 bg-primary dark:bg-primary/90 rounded-lg p-6 text-white h-fit">
            <div className="text-2xl font-bold mb-2">bitback</div>
            <div className="text-sm mb-1 text-white/80">$Satoshi</div>
            <div className="text-xl font-bold mb-1">$772,057</div>
            <div className="text-sm mb-6 text-white/80">${(userStats as any)?.totalEarnings || '339.89'}</div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <TrendingUp className="h-5 w-5" />
                <span className="font-medium">Earn</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors cursor-pointer">
                <Wallet className="h-5 w-5" />
                <span>Wallet</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors cursor-pointer">
                <Calendar className="h-5 w-5" />
                <span>Profile</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative max-w-md mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder=""
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-10 bg-gradient-to-r from-muted/80 to-muted/60 dark:from-muted/40 dark:to-muted/60 border border-border/30 focus:border-primary/50 shadow-sm transition-all"
                />
              </div>
              <div className="mb-6">
                <Button variant="outline" size="sm" className="rounded-md border bg-gradient-to-r from-background to-muted/20 hover:from-muted/30 hover:to-muted/50 transition-all duration-200 shadow-sm">
                  All Stores <span className="ml-1">⌄</span>
                </Button>
              </div>
            </div>

            {/* Store List - Lolli Desktop Style */}
            <div className="space-y-0 border border-border rounded-lg overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-border bg-background hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Adidas</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Up to 15% Back
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-primary border-primary hover:bg-primary hover:text-white rounded-md px-6"
                  onClick={() => handleEarnClick(featuredStores[2])}
                >
                  Shop
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b border-border bg-background hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">U</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Udemy</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Up to 12% Back
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-primary border-primary hover:bg-primary hover:text-white rounded-md px-6"
                  onClick={() => handleEarnClick(featuredStores[9])}
                >
                  Shop
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b border-border bg-background hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Everlane</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Up to 8% Back
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-primary border-primary hover:bg-primary hover:text-white rounded-md px-6"
                  onClick={() => handleEarnClick(featuredStores[14])}
                >
                  Shop
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b border-border bg-background hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">G</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Groupon</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Up to 8% Back
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-primary border-primary hover:bg-primary hover:text-white rounded-md px-6"
                  onClick={() => handleEarnClick(featuredStores[11])}
                >
                  Shop
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b border-border bg-background hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">B</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Booking.com</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Up to 6% Back
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-primary border-primary hover:bg-primary hover:text-white rounded-md px-6"
                  onClick={() => handleEarnClick(featuredStores[12])}
                >
                  Shop
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-background hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">C</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Chewy</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Up to 4% Back
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-primary border-primary hover:bg-primary hover:text-white rounded-md px-6"
                  onClick={() => handleEarnClick(featuredStores[13])}
                >
                  Shop
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile layout removed - Desktop only */}
        <div className="hidden">
          {/* Search - Fixed on mobile */}
          <div className="sticky top-0 bg-background z-10 py-4 border-b">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                ←
              </Button>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search Categories & Stores"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-12 bg-gradient-to-r from-muted/80 to-muted/60 dark:from-muted/40 dark:to-muted/60 border border-border/30 focus:border-primary/50 shadow-sm transition-all"
                />
                <Button size="sm" className="absolute right-1 top-1 h-8 w-8 p-0 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-sm">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Online Offers */}
          <div className="py-6">
            <div className="mb-4">
              <h2 className="font-semibold text-lg">Online Offers</h2>
              <p className="text-sm text-muted-foreground">Shop online from the BitBack app</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div>
                    <div className="font-semibold">Ace Hardware</div>
                    <div className="text-sm text-primary">Up to 2.5%</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => handleEarnClick(featuredStores[6])}
                >
                  Earn
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div>
                    <div className="font-semibold">Alo Yoga</div>
                    <div className="text-sm text-primary">Up to 7.5%</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => handleEarnClick(featuredStores[7])}
                >
                  Earn
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div>
                    <div className="font-semibold">Adidas</div>
                    <div className="text-sm text-primary">Up to 5%</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => handleEarnClick(featuredStores[2])}
                >
                  Earn
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">C</span>
                  </div>
                  <div>
                    <div className="font-semibold">Coinbase</div>
                    <div className="text-sm text-primary">Up to $25</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => handleEarnClick(featuredStores[8])}
                >
                  Earn
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">U</span>
                  </div>
                  <div>
                    <div className="font-semibold">Udemy</div>
                    <div className="text-sm text-primary">Up to 16%</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => handleEarnClick(featuredStores[9])}
                >
                  Earn
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">I</span>
                  </div>
                  <div>
                    <div className="font-semibold">Instacart</div>
                    <div className="text-sm text-primary">Up to 5%</div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => handleEarnClick(featuredStores[10])}
                >
                  Earn
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}