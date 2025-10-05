import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { 
  Search, 
  TrendingUp,
  Wallet,
  User,
  Globe,
  MapPin
} from "lucide-react";

interface Store {
  id: string;
  name: string;
  logo: string;
  cashbackRate: string;
  category: string;
  website: string;
  featured?: boolean;
}

const domesticStores: Store[] = [
  { id: "coupang", name: "쿠팡", logo: "쿠", cashbackRate: "최대 3%", category: "쇼핑", website: "https://coupang.com", featured: true },
  { id: "naver", name: "네이버 쇼핑", logo: "N", cashbackRate: "최대 2%", category: "쇼핑", website: "https://shopping.naver.com", featured: true },
  { id: "gmarket", name: "G마켓", logo: "G", cashbackRate: "최대 2.5%", category: "쇼핑", website: "https://gmarket.co.kr" },
  { id: "elevenst", name: "11번가", logo: "11", cashbackRate: "최대 2%", category: "쇼핑", website: "https://11st.co.kr" },
  { id: "ssg", name: "SSG.COM", logo: "S", cashbackRate: "최대 2%", category: "쇼핑", website: "https://ssg.com" },
];

const internationalStores: Store[] = [
  { id: "amazon", name: "Amazon", logo: "A", cashbackRate: "Up to 8%", category: "Shopping", website: "https://www.amazon.com", featured: true },
  { id: "ebay", name: "eBay", logo: "e", cashbackRate: "Up to 4%", category: "Shopping", website: "https://ebay.com", featured: true },
  { id: "booking", name: "Booking.com", logo: "B", cashbackRate: "Up to 40%", category: "Travel", website: "https://booking.com", featured: true },
  { id: "expedia", name: "Expedia", logo: "E", cashbackRate: "Up to 6%", category: "Travel", website: "https://expedia.com", featured: true },
  { id: "hotels", name: "Hotels.com", logo: "H", cashbackRate: "Up to 7%", category: "Travel", website: "https://hotels.com" },
  { id: "airbnb", name: "Airbnb", logo: "A", cashbackRate: "Up to 5%", category: "Travel", website: "https://airbnb.com" },
  { id: "nike", name: "Nike", logo: "N", cashbackRate: "Up to 11%", category: "Fashion", website: "https://nike.com" },
  { id: "adidas", name: "Adidas", logo: "A", cashbackRate: "Up to 10%", category: "Fashion", website: "https://adidas.com" },
  { id: "microsoft", name: "Microsoft Store", logo: "M", cashbackRate: "Up to 10%", category: "Electronics", website: "https://microsoft.com/store" },
  { id: "bestbuy", name: "Best Buy", logo: "B", cashbackRate: "Up to 4%", category: "Electronics", website: "https://bestbuy.com" },
  { id: "walmart", name: "Walmart", logo: "W", cashbackRate: "Up to 4%", category: "Shopping", website: "https://walmart.com" },
  { id: "target", name: "Target", logo: "T", cashbackRate: "Up to 8%", category: "Shopping", website: "https://target.com" },
  { id: "sephora", name: "Sephora", logo: "S", cashbackRate: "Up to 10%", category: "Beauty", website: "https://sephora.com" },
  { id: "macys", name: "Macy's", logo: "M", cashbackRate: "Up to 10%", category: "Fashion", website: "https://macys.com" },
  { id: "nordstrom", name: "Nordstrom", logo: "N", cashbackRate: "Up to 10%", category: "Fashion", website: "https://nordstrom.com" },
  { id: "udemy", name: "Udemy", logo: "U", cashbackRate: "Up to 50%", category: "Education", website: "https://udemy.com" },
  { id: "coursera", name: "Coursera", logo: "C", cashbackRate: "Up to 45%", category: "Education", website: "https://coursera.org" },
  { id: "skillshare", name: "Skillshare", logo: "S", cashbackRate: "Up to 30%", category: "Education", website: "https://skillshare.com" },
  { id: "aliexpress", name: "AliExpress", logo: "A", cashbackRate: "Up to 50%", category: "Shopping", website: "https://aliexpress.com" },
  { id: "etsy", name: "Etsy", logo: "E", cashbackRate: "Up to 4%", category: "Handmade", website: "https://etsy.com" },
  { id: "wayfair", name: "Wayfair", logo: "W", cashbackRate: "Up to 7%", category: "Home", website: "https://wayfair.com" },
  { id: "homedepot", name: "Home Depot", logo: "H", cashbackRate: "Up to 3%", category: "Home", website: "https://homedepot.com" },
  { id: "lowes", name: "Lowe's", logo: "L", cashbackRate: "Up to 3%", category: "Home", website: "https://lowes.com" },
  { id: "groupon", name: "Groupon", logo: "G", cashbackRate: "Up to 8%", category: "Deals", website: "https://groupon.com" },
  { id: "stubhub", name: "StubHub", logo: "S", cashbackRate: "Up to 5%", category: "Events", website: "https://stubhub.com" },
  { id: "viator", name: "Viator", logo: "V", cashbackRate: "Up to 8%", category: "Travel", website: "https://viator.com" },
  { id: "tripadvisor", name: "TripAdvisor", logo: "T", cashbackRate: "Up to 5%", category: "Travel", website: "https://tripadvisor.com" },
  { id: "agoda", name: "Agoda", logo: "A", cashbackRate: "Up to 7%", category: "Travel", website: "https://agoda.com" },
  { id: "rakuten", name: "Rakuten", logo: "R", cashbackRate: "Up to 40%", category: "Shopping", website: "https://rakuten.com" },
  { id: "shopify", name: "Shopify", logo: "S", cashbackRate: "Up to 200%", category: "E-commerce", website: "https://shopify.com" },
];

export default function EarnNew() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("international");

  const { data: userStats } = useQuery({
    queryKey: ['/api/user/stats'],
    retry: false,
  });

  const filterStores = (stores: Store[]) => {
    return stores.filter(store => {
      const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           store.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
  };

  const filteredDomesticStores = filterStores(domesticStores);
  const filteredInternationalStores = filterStores(internationalStores);

  const handleStoreClick = (store: Store) => {
    if (!isAuthenticated) {
      window.location.href = '/api/login';
      return;
    }
    window.open(store.website, '_blank');
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-4 lg:py-8">
        {/* Mobile & Tablet Optimized Layout */}
        <div className="flex gap-4 lg:gap-6">
          {/* Left Wallet Card - Mobile Optimized */}
          <div className="w-32 sm:w-40 lg:w-48 flex-shrink-0">
            <div className="bg-primary rounded-2xl p-4 lg:p-6 text-white sticky top-4">
              <div className="text-lg lg:text-2xl font-bold mb-2">bitback</div>
              <div className="text-xs text-white/80 mb-1">$Satoshi</div>
              <div className="text-base lg:text-xl font-bold mb-1">$772,057</div>
              <div className="text-xs text-white/80 mb-4">${(userStats as any)?.totalEarnings || '339.89'}</div>
              
              <div className="space-y-2">
                <button 
                  className="w-full flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-lg p-2 lg:p-3 transition-colors text-sm lg:text-base"
                  data-testid="button-earn"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>Earn</span>
                </button>
                <button 
                  className="w-full flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg p-2 lg:p-3 transition-colors text-sm lg:text-base"
                  data-testid="button-wallet"
                >
                  <Wallet className="h-4 w-4" />
                  <span>Wallet</span>
                </button>
                <button 
                  className="w-full flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg p-2 lg:p-3 transition-colors text-sm lg:text-base"
                  data-testid="button-profile"
                >
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Content Area - Mobile Optimized */}
          <div className="flex-1 min-w-0">
            {/* Search Bar */}
            <div className="mb-4 lg:mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground" />
                <Input
                  placeholder="Search stores..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 lg:pl-10 h-10 lg:h-12 bg-muted/50 dark:bg-muted/30 border-0 focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                  data-testid="input-search-stores"
                />
              </div>
            </div>

            {/* Tab Indicator */}
            <div className="flex items-center gap-2 mb-3 lg:mb-4">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {activeTab === "domestic" ? "국내" : "해외"}
              </span>
            </div>

            {/* Section Title */}
            <div className="mb-4 lg:mb-6">
              <h2 className="text-lg lg:text-2xl font-bold text-foreground">
                {activeTab === "domestic" ? "국내 매장" : `해외 매장 (${internationalStores.length}개)`}
              </h2>
              <p className="text-xs lg:text-sm text-muted-foreground mt-1">
                {activeTab === "domestic" ? "한국 주요 쇼핑몰에서 캐시백을 받으세요" : "글로벌 브랜드에서 최대 200% 캐시백"}
              </p>
            </div>

            {/* Tabs - Minimal Style */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="hidden">
                <TabsTrigger value="domestic">국내</TabsTrigger>
                <TabsTrigger value="international">해외</TabsTrigger>
              </TabsList>

              {/* Store List - Mobile Optimized */}
              <TabsContent value="domestic" className="mt-0">
                <div className="space-y-2 lg:space-y-3">
                  {filteredDomesticStores.map((store) => (
                    <button
                      key={store.id}
                      onClick={() => handleStoreClick(store)}
                      className="w-full flex items-center gap-3 lg:gap-4 p-3 lg:p-4 bg-background hover:bg-muted/50 dark:hover:bg-muted/30 rounded-xl transition-colors text-left border border-border/50"
                      data-testid={`button-store-${store.id}`}
                    >
                      <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                        <span className="text-white font-bold text-sm lg:text-base">{store.logo}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground text-sm lg:text-base truncate">{store.name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="international" className="mt-0">
                <div className="space-y-2 lg:space-y-3">
                  {filteredInternationalStores.map((store) => (
                    <button
                      key={store.id}
                      onClick={() => handleStoreClick(store)}
                      className="w-full flex items-center gap-3 lg:gap-4 p-3 lg:p-4 bg-background hover:bg-muted/50 dark:hover:bg-muted/30 rounded-xl transition-colors text-left border border-border/50"
                      data-testid={`button-store-${store.id}`}
                    >
                      <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                        <span className="text-white font-bold text-sm lg:text-base">{store.logo}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground text-sm lg:text-base truncate">{store.name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Tab Switcher at Bottom - Mobile Style */}
            <div className="mt-6 lg:mt-8 flex gap-2 justify-center">
              <Button
                variant={activeTab === "domestic" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab("domestic")}
                className="rounded-full px-6"
                data-testid="tab-domestic"
              >
                <MapPin className="h-4 w-4 mr-2" />
                국내
              </Button>
              <Button
                variant={activeTab === "international" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab("international")}
                className="rounded-full px-6"
                data-testid="tab-international"
              >
                <Globe className="h-4 w-4 mr-2" />
                해외
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
