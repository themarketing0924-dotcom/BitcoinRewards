import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EarningsChart } from '@/components/EarningsChart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import { History, DollarSign, Calendar, Check, Chrome } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { isUnauthorizedError } from '@/lib/authUtils';
import { Link } from 'wouter';
import type { Transaction } from '@shared/schema';

export default function Dashboard() {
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

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery({
    queryKey: ['/api/transactions'],
    retry: false,
  });

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="loading-pulse w-12 h-12 rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500/20 text-green-500">{t('dashboard.completed')}</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-500">{t('dashboard.pending')}</Badge>;
      case 'failed':
        return <Badge className="bg-red-500/20 text-red-500">{t('dashboard.failed')}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'cashback':
        return <DollarSign className="h-4 w-4 text-green-500" />;
      case 'daily_stack':
        return <div className="text-sm">🎁</div>;
      case 'referral':
        return <div className="text-sm">👥</div>;
      default:
        return <History className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('dashboard.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('dashboard.subtitle')}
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
            <EarningsChart data={userStats as any || { totalEarnings: '0', monthlyEarnings: '0', transactionCount: 0 }} />
          )}
        </div>

        {/* BitBack Dashboard Layout */}
        <div className="flex gap-8 min-h-[600px]">
          {/* Left Sidebar - BitBack Style */}
          <div className="w-72 bg-gradient-to-br from-primary to-purple-600 dark:from-primary/90 dark:to-purple-600/90 rounded-2xl p-8 text-white shadow-xl">
            {/* Header */}
            <div className="mb-8">
              <Link href="/" className="text-3xl font-bold mb-2 hover:text-white/80 transition-colors cursor-pointer block" data-testid="link-logo">
                bitback
              </Link>
              <div className="text-sm text-white/80 mb-1">BitBack Earnings</div>
            </div>
            
            {/* Balance Display */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <div className="text-4xl font-bold">${(userStats as any)?.totalEarnings?.split('.')[0] || '0'}</div>
                <div className="text-lg font-medium text-white/80">.{(userStats as any)?.totalEarnings?.split('.')[1] || '00'}</div>
              </div>
              <div className="text-sm text-white/70">Total Earnings</div>
            </div>
            
            {/* Navigation Menu */}
            <nav className="space-y-2">
              <Link href="/dashboard" data-testid="link-dashboard">
                <div className="flex items-center gap-4 bg-white/20 rounded-xl p-4 cursor-pointer hover:bg-white/30 transition-colors">
                  <DollarSign className="h-6 w-6" />
                  <span className="font-semibold text-lg">{t('nav.dashboard')}</span>
                </div>
              </Link>
              
              <Link href="/wallet/balance" data-testid="link-wallet">
                <div className="flex items-center gap-4 text-white/80 hover:text-white rounded-xl p-4 cursor-pointer hover:bg-white/10 transition-colors">
                  <DollarSign className="h-6 w-6" />
                  <span className="font-medium text-lg">{t('nav.wallet')}</span>
                </div>
              </Link>
              
              <Link href="/profile/settings" data-testid="link-profile">
                <div className="flex items-center gap-4 text-white/80 hover:text-white rounded-xl p-4 cursor-pointer hover:bg-white/10 transition-colors">
                  <Calendar className="h-6 w-6" />
                  <span className="font-medium text-lg">{t('nav.profile')}</span>
                </div>
              </Link>
            </nav>
            
            {/* Bottom Action */}
            <div className="mt-12">
              <Button 
                className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 rounded-xl py-3 text-lg font-semibold transition-colors"
                variant="outline"
                data-testid="button-chrome-extension"
              >
                <Chrome className="mr-3 h-5 w-5" />
                Get Chrome Extension
              </Button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 bg-card dark:bg-card/50 rounded-2xl p-8 shadow-lg border border-border/50">
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1">Earn Bitcoin & Cash Back</h2>
                  <p className="text-muted-foreground">Shop at 25,000+ stores and start earning rewards today</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Available Stores</div>
                  <div className="text-2xl font-bold text-primary">25,000+</div>
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-green-600 dark:text-green-400 font-medium">This Month</div>
                      <div className="text-2xl font-bold text-green-700 dark:text-green-300">${(userStats as any)?.monthlyEarnings || '0.00'}</div>
                    </div>
                    <div className="text-green-500 text-xl">💰</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total Orders</div>
                      <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{(userStats as any)?.transactionCount || 0}</div>
                    </div>
                    <div className="text-blue-500 text-xl">📦</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border-purple-200 dark:border-purple-800">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-purple-600 dark:text-purple-400 font-medium">Max Reward</div>
                      <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">30%</div>
                    </div>
                    <div className="text-purple-500 text-xl">🎯</div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Search and Filter */}
            <div className="mb-6">
              <div className="flex gap-4 items-center mb-4">
                <div className="relative flex-1 max-w-md">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-muted-foreground text-sm">🔍</span>
                  </div>
                  <input
                    placeholder="Search stores..."
                    className="w-full pl-10 pr-4 h-10 bg-gradient-to-r from-muted/50 to-muted/30 dark:from-muted/30 dark:to-muted/20 border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary/50 shadow-sm transition-all"
                    data-testid="input-search-stores"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-border rounded-lg px-4 py-2 bg-gradient-to-r from-background to-muted/20 hover:from-muted/30 hover:to-muted/50 transition-all shadow-sm"
                    data-testid="button-all-stores"
                  >
                    All Stores <span className="ml-1 text-xs">⌄</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-border rounded-lg px-4 py-2 hover:bg-muted/50 transition-colors"
                    data-testid="button-featured"
                  >
                    Featured
                  </Button>
                </div>
              </div>
            </div>

            {/* Featured Stores */}
            <div className="space-y-2">
              {[
                { name: 'Adidas', logo: 'A', color: 'black', rate: '15%' },
                { name: 'Microsoft', logo: 'M', color: 'blue-600', rate: '8%' },
                { name: 'Nike', logo: 'N', color: 'black', rate: '12%' },
                { name: 'Booking.com', logo: 'B', color: 'blue-500', rate: '6%' },
                { name: 'Best Buy', logo: 'B', color: 'yellow-500', rate: '4%' },
              ].map((store, index) => (
                <Card key={store.name} className="hover:shadow-md transition-all duration-200 border-border/50 hover:border-primary/30">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 bg-${store.color} rounded-lg flex items-center justify-center shadow-sm`}>
                          <span className="text-white font-bold text-sm">{store.logo}</span>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="font-semibold text-foreground min-w-[120px]">{store.name}</div>
                          <div className="text-sm text-muted-foreground">Up to {store.rate} back</div>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-white rounded-lg px-6 py-2 font-medium shadow-sm hover:shadow-md transition-all"
                        data-testid={`button-shop-${store.name.toLowerCase()}`}
                      >
                        Shop
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <Card className="mb-8 bg-gradient-to-r from-primary/20 to-purple-500/20 border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <span>{t('dashboard.availableBalance')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground mb-2">
              ${(userStats as any)?.availableBalance || '0.00'}
            </div>
            <p className="text-sm text-muted-foreground">
              {t('dashboard.readyToWithdraw')}
            </p>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <History className="h-5 w-5 text-primary" />
              <span>{t('dashboard.transactionHistory')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {transactionsLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="loading-pulse w-10 h-10 rounded-full"></div>
                    <div className="flex-1">
                      <div className="loading-pulse h-4 w-32 mb-2"></div>
                      <div className="loading-pulse h-3 w-20"></div>
                    </div>
                    <div className="loading-pulse h-6 w-16"></div>
                  </div>
                ))}
              </div>
            ) : Array.isArray(transactions) && transactions.length > 0 ? (
              <div className="space-y-4">
                {(transactions as Transaction[]).map((transaction: Transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        {getTransactionIcon(transaction.type)}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">
                          {transaction.description || t(`dashboard.transactionTypes.${transaction.type}`)}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(transaction.createdAt!).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-semibold text-foreground">
                        +${transaction.cashbackAmount || transaction.amount}
                      </div>
                      {getStatusBadge(transaction.status!)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t('dashboard.noTransactions')}</p>
              </div>
            )}
          </CardContent>
        </Card>
        {/* Success Banner */}
        <div className="mt-8 mb-8">
          <Card className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 dark:from-green-950/30 dark:via-emerald-950/30 dark:to-teal-950/30 border-green-200 dark:border-green-800">
            <CardContent className="p-8 text-center">
              <div className="mb-4 text-4xl">💰</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {t('dashboard.successBanner.title')}
              </h3>
              <p className="text-lg text-muted-foreground mb-4">
                {t('dashboard.successBanner.subtitle')}
              </p>
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-join-now"
              >
                {t('dashboard.successBanner.cta')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
