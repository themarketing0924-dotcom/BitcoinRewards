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
  Filter, 
  Coins, 
  TrendingUp,
  ArrowRight,
  Gift,
  Play,
  Wallet,
  Calendar,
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
  cardBoost?: boolean;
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

const categories = [
  "Travel", "Clothing", "Pet Supplies", "Health & Beauty", 
  "mattress", "education", "software", "home essentials"
];

export default function EarnNew() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [activeTab, setActiveTab] = useState("international");

  const { data: userStats } = useQuery({
    queryKey: ['/api/user/stats'],
    retry: false,
  });

  const filterStores = (stores: Store[]) => {
    return stores.filter(store => {
      const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           store.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || store.category.toLowerCase().includes(selectedCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  };

  const filteredDomesticStores = filterStores(domesticStores);
  const filteredInternationalStores = filterStores(internationalStores);

  const handleEarnClick = (store: Store) => {
    if (!isAuthenticated) {
      window.location.href = '/api/login';
      return;
    }
    window.open(store.website, '_blank');
  };

  const renderStoreList = (stores: Store[]) => (
    <div className="space-y-2">
      {stores.map((store) => (
        <div key={store.id} className="flex items-center justify-between p-4 border-b border-border bg-background hover:bg-muted/30 transition-colors rounded-lg">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">{store.logo}</span>
            </div>
            <div className="flex items-center gap-6 flex-1">
              <div className="font-semibold text-foreground min-w-[120px]">{store.name}</div>
              <div className="text-sm text-muted-foreground">{store.cashbackRate}</div>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            className="text-primary border-primary hover:bg-primary hover:text-white rounded-lg px-6 transition-colors"
            onClick={() => handleEarnClick(store)}
            data-testid={`button-shop-${store.id}`}
          >
            Shop
          </Button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Header />
      
      {/* Mobile Hero Section - Removed */}
      <div className="hidden lg:hidden">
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
                  placeholder="Search stores..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-10 bg-gradient-to-r from-muted/80 to-muted/60 dark:from-muted/40 dark:to-muted/60 border border-border/30 focus:border-primary/50 shadow-sm transition-all"
                  data-testid="input-search-stores"
                />
              </div>
            </div>

            {/* Tabs for Domestic/International */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
                <TabsTrigger value="domestic" className="flex items-center gap-2" data-testid="tab-domestic">
                  <MapPin className="h-4 w-4" />
                  <span>국내</span>
                </TabsTrigger>
                <TabsTrigger value="international" className="flex items-center gap-2" data-testid="tab-international">
                  <Globe className="h-4 w-4" />
                  <span>해외</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="domestic" className="mt-0">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">국내 매장</h3>
                  <p className="text-sm text-muted-foreground">한국 주요 쇼핑몰에서 캐시백을 받으세요</p>
                </div>
                {renderStoreList(filteredDomesticStores)}
              </TabsContent>

              <TabsContent value="international" className="mt-0">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">해외 매장 ({internationalStores.length}개)</h3>
                  <p className="text-sm text-muted-foreground">글로벌 브랜드에서 최대 200% 캐시백</p>
                </div>
                {renderStoreList(filteredInternationalStores)}
              </TabsContent>
            </Tabs>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}