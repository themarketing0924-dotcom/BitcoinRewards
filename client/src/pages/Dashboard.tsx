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
import { History, DollarSign, Calendar, Check } from 'lucide-react';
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

        {/* Earn Section - BitBack Style */}
        <div className="mb-8">
          <div className="flex gap-8">
            {/* Sidebar */}
            <div className="w-64 bg-primary dark:bg-primary/90 rounded-lg p-6 text-white h-fit">
              <Link href="/" className="text-2xl font-bold mb-2 hover:text-white/80 transition-colors cursor-pointer block">bitback</Link>
              <div className="text-sm mb-1 text-white/80">$Satoshi</div>
              <div className="text-xl font-bold mb-1">$772,057</div>
              <div className="text-sm mb-6 text-white/80">${(userStats as any)?.totalEarnings || '339.89'}</div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                  <DollarSign className="h-5 w-5" />
                  <span className="font-medium">Earn</span>
                </div>
                <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors cursor-pointer">
                  <DollarSign className="h-5 w-5" />
                  <span>Wallet</span>
                </div>
                <div className="flex items-center gap-3 text-white/70 hover:text-white transition-colors cursor-pointer">
                  <Calendar className="h-5 w-5" />
                  <span>Profile</span>
                </div>
              </div>
            </div>

            {/* Main Earn Content */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-6">Earn from 25,000+ stores.</h2>
              
              {/* Search Bar */}
              <div className="mb-6">
                <div className="relative max-w-md mb-4">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground">
                    🔍
                  </div>
                  <input
                    placeholder=""
                    className="w-full pl-10 h-10 bg-gradient-to-r from-muted/80 to-muted/60 dark:from-muted/40 dark:to-muted/60 border border-border/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary/50 shadow-sm transition-all"
                  />
                </div>
                <div className="mb-6">
                  <button className="border border-border rounded-md px-4 py-2 text-sm bg-gradient-to-r from-background to-muted/20 hover:from-muted/30 hover:to-muted/50 transition-all duration-200 shadow-sm">
                    All Stores <span className="ml-1">⌄</span>
                  </button>
                </div>
              </div>

              {/* Store List */}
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
                  <button className="border border-primary text-primary hover:bg-primary hover:text-white rounded-md px-6 py-2 text-sm transition-colors">
                    Shop
                  </button>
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
                  <button className="border border-primary text-primary hover:bg-primary hover:text-white rounded-md px-6 py-2 text-sm transition-colors">
                    Shop
                  </button>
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
                  <button className="border border-primary text-primary hover:bg-primary hover:text-white rounded-md px-6 py-2 text-sm transition-colors">
                    Shop
                  </button>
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
                  <button className="border border-primary text-primary hover:bg-primary hover:text-white rounded-md px-6 py-2 text-sm transition-colors">
                    Shop
                  </button>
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
                  <button className="border border-primary text-primary hover:bg-primary hover:text-white rounded-md px-6 py-2 text-sm transition-colors">
                    Shop
                  </button>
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
                  <button className="border border-primary text-primary hover:bg-primary hover:text-white rounded-md px-6 py-2 text-sm transition-colors">
                    Shop
                  </button>
                </div>
              </div>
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
      </main>

      <Footer />
    </div>
  );
}
