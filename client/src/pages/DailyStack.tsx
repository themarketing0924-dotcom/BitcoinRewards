import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { DailyStackGame } from '@/components/DailyStackGame';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import { Gift, Calendar, Trophy, TrendingUp } from 'lucide-react';
import type { DailyStackEntry } from '@shared/schema';

export default function DailyStack() {
  const { t } = useTranslation();
  const { isAuthenticated, isLoading } = useAuth();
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

  const { data: todayEntry } = useQuery({
    queryKey: ['/api/daily-stack'],
    retry: false,
  });

  const { data: allEntries, isLoading: entriesLoading } = useQuery({
    queryKey: ['/api/daily-stack/history'],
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

  // Calculate stats from entries
  const totalWinnings = Array.isArray(allEntries) ? allEntries.reduce((sum: number, entry: DailyStackEntry) => 
    sum + parseFloat(entry.reward), 0) : 0;
  const playedDays = Array.isArray(allEntries) ? allEntries.length : 0;
  const avgWinning = playedDays > 0 ? totalWinnings / playedDays : 0;

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            <span className="gradient-text">{t('dailyStack.title')}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('dailyStack.description')}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t('dailyStack.totalWinnings')}
              </CardTitle>
              <Trophy className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ${totalWinnings.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">
                {t('dailyStack.fromDailyStack')}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/20 to-green-500/5 border-green-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t('dailyStack.daysPlayed')}
              </CardTitle>
              <Calendar className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {playedDays}
              </div>
              <p className="text-xs text-muted-foreground">
                {t('dailyStack.consecutiveDays')}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border-orange-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t('dailyStack.avgWinning')}
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ${avgWinning.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">
                {t('dailyStack.perPlay')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Daily Stack Game */}
        <div className="mb-8">
          <DailyStackGame todayEntry={todayEntry as DailyStackEntry} />
        </div>

        {/* Recent Winnings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Gift className="h-5 w-5 text-primary" />
              <span>{t('dailyStack.recentWinnings')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {entriesLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="loading-pulse h-4 w-32"></div>
                    <div className="loading-pulse h-6 w-16"></div>
                  </div>
                ))}
              </div>
            ) : Array.isArray(allEntries) && allEntries.length > 0 ? (
              <div className="space-y-4">
                {allEntries.slice(0, 10).map((entry: DailyStackEntry) => (
                  <div key={entry.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">🎁</div>
                      <div>
                        <div className="font-medium text-foreground">
                          {t('dailyStack.dailyReward')}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(entry.date!).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-green-500 text-lg">
                        +${entry.reward}
                      </div>
                      <Badge className="bg-green-500/20 text-green-500">
                        {t('dashboard.completed')}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t('dailyStack.noWinningsYet')}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
