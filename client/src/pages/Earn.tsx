import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Star, TrendingUp, Filter } from "lucide-react";
import { SiVisa, SiMastercard } from "react-icons/si";

interface Store {
  id: number;
  name: string;
  description: string;
  logoUrl: string;
  cashbackRate: number;
  category: string;
  featured: boolean;
  isActive: boolean;
}

export default function Earn() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();

  const { data: stores = [], isLoading } = useQuery<Store[]>({
    queryKey: ["/api/stores"],
  });

  const featuredStores = stores.filter(store => store.featured);
  const allStores = stores.filter(store => store.isActive);

  const getStoreIcon = (storeName: string) => {
    const name = storeName.toLowerCase();
    if (name.includes('visa') || name.includes('비자')) return SiVisa;
    if (name.includes('mastercard') || name.includes('마스터')) return SiMastercard;
    return Star;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-muted dark:bg-muted/50 rounded-full mb-4"></div>
                  <div className="h-4 bg-muted dark:bg-muted/50 rounded mb-2"></div>
                  <div className="h-3 bg-muted dark:bg-muted/50 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-blue-600/10 dark:from-primary/20 dark:to-blue-600/20 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            {t('earn.title', '캐시백으로 수익 창출')}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('earn.subtitle', '1,000개 이상의 파트너 스토어에서 쇼핑하고 비트코인과 현금 리워드를 받으세요')}
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder={t('earn.searchPlaceholder', '스토어 검색...')}
                className="pl-10"
              />
            </div>
            <Button>
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Stores */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">{t('earn.featured', '인기 스토어')}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Priceline */}
            <Card className="card-hover group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <div className="text-white font-bold text-xs">P</div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{t('stores.priceline', '프라이스라인')}</h3>
                      <p className="text-sm text-muted-foreground">{t('stores.travel', '여행')}</p>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                    {t('earn.cashback', '최대 3.5% 혜택')}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* 렌탈카 닷컴 */}
            <Card className="card-hover group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center text-white font-bold">
                      R
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{t('stores.rentalcars', '렌탈카스 닷컴')}</h3>
                      <p className="text-sm text-muted-foreground">{t('stores.travel', '여행')}</p>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                    {t('earn.cashback', '최대 3.5% 혜택')}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* 울타 */}
            <Card className="card-hover group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                      <div className="text-white font-bold text-xs">U</div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{t('stores.ulta', '울타')}</h3>
                      <p className="text-sm text-muted-foreground">{t('stores.beauty', '뷰티')}</p>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                    {t('earn.cashback', '최대 3.5% 혜택')}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* EM 화장품 */}
            <Card className="card-hover group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white font-bold">
                      EM
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{t('stores.em', 'EM 화장품')}</h3>
                      <p className="text-sm text-muted-foreground">{t('stores.beauty', '뷰티')}</p>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                    {t('earn.cashback', '최대 3% 혜택')}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* 마스터 & 다이나믹 */}
            <Card className="card-hover group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      M&D
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{t('stores.master', '마스터 & 다이나믹')}</h3>
                      <p className="text-sm text-muted-foreground">{t('stores.electronics', '전자제품')}</p>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                    {t('earn.cashback', '최대 3% 혜택')}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* 오피스디포 */}
            <Card className="card-hover group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                      OD
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{t('stores.officedepot', '오피스디포와 오피스맥스')}</h3>
                      <p className="text-sm text-muted-foreground">{t('stores.office', '사무용품')}</p>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                    {t('earn.cashback', '최대 3% 혜택')}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Button size="lg" className="px-8">
              {t('earn.viewAllStores', '모든 스토어 보기')}
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-muted/30 dark:bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t('earn.howItWorks', '어떻게 작동하나요?')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t('earn.step1.title', '스토어 선택')}
              </h3>
              <p className="text-muted-foreground">
                {t('earn.step1.description', '1,000개 이상의 파트너 스토어에서 원하는 곳을 선택하세요')}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t('earn.step2.title', '일반적으로 쇼핑')}
              </h3>
              <p className="text-muted-foreground">
                {t('earn.step2.description', '평소처럼 쇼핑하고 결제하세요')}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t('earn.step3.title', '리워드 받기')}
              </h3>
              <p className="text-muted-foreground">
                {t('earn.step3.description', '비트코인 또는 현금으로 캐시백을 받으세요')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}