import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EarningsChart } from '@/components/EarningsChart';
import { DailyStackGame } from '@/components/DailyStackGame';
import { StoreCard } from '@/components/StoreCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { TrendingUp, Store, Gift, ArrowRight } from 'lucide-react';
import { isUnauthorizedError } from '@/lib/authUtils';

export default function Home() {
  const { t } = useTranslation();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: t('auth.unauthorized'),
        description: t('auth.redirectingToLogin'),
        variant: 'destructive',
      });
      setTimeout(() => {
        window.location.href = '/api/login';
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast, t]);

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/user/stats'],
    retry: false,
  });

  const { data: featuredStores, isLoading: storesLoading } = useQuery({
    queryKey: ['/api/stores/featured'],
    retry: false,
  });

  const { data: dailyStackEntry } = useQuery({
    queryKey: ['/api/daily-stack'],
    retry: false,
  });

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="loading-pulse w-12 h-12 rounded-full mx-auto mb-4 dark:bg-muted/50"></div>
          <p className="text-muted-foreground">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('home.welcomeBack', 'Welcome back')}, {(user as any)?.firstName || t('common.user', 'User')}!
          </h1>
          <p className="text-muted-foreground">
            {t('home.continueEarning', "Here's your earning overview and latest opportunities.")}
          </p>
        </div>

        {/* Earnings Overview */}
        <div className="mb-8">
          {statsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="loading-pulse h-32"></div>
              ))}
            </div>
          ) : (
            <EarningsChart data={userStats || { totalEarnings: '0', monthlyEarnings: '0', transactionCount: 0 }} />
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Stack Game */}
          <DailyStackGame todayEntry={dailyStackEntry} />

          {/* Quick Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>{t('home.quickActions')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/stores">
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center space-x-2">
                    <Store className="h-4 w-4" />
                    <span>{t('home.browseStores')}</span>
                  </div>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              
              <Link href="/dashboard">
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>{t('home.viewEarnings')}</span>
                  </div>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              
              <Link href="/daily-stack">
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center space-x-2">
                    <Gift className="h-4 w-4" />
                    <span>{t('home.playDailyStack')}</span>
                  </div>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Featured Stores */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {t('home.featuredStores')}
            </h2>
            <Link href="/stores">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                {t('common.viewAll')} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {storesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="loading-pulse h-48 rounded-lg"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredStores?.slice(0, 6).map((store: any) => (
                <StoreCard
                  key={store.id}
                  store={store}
                  onEarn={(store) => {
                    window.open(store.websiteUrl, '_blank');
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
