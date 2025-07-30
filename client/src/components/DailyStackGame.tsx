import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { Gift, Sparkles, Clock } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface DailyStackGameProps {
  todayEntry?: {
    id: string;
    reward: string;
    completed: boolean;
    date: string;
  };
}

export function DailyStackGame({ todayEntry }: DailyStackGameProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isRevealing, setIsRevealing] = useState(false);

  const playMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/daily-stack/play');
      return response.json();
    },
    onSuccess: (data) => {
      setIsRevealing(true);
      setTimeout(() => {
        toast({
          title: t('dailyStack.congratulations'),
          description: t('dailyStack.wonAmount', { amount: data.reward }),
          variant: 'default',
        });
        setIsRevealing(false);
      }, 2000);
      
      queryClient.invalidateQueries({ queryKey: ['/api/daily-stack'] });
      queryClient.invalidateQueries({ queryKey: ['/api/user/stats'] });
    },
    onError: (error: Error) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const hasPlayedToday = todayEntry?.completed;

  return (
    <Card className="bg-gradient-to-br from-primary/20 via-purple-500/10 to-pink-500/10 border-primary/30">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center space-x-2">
          <Gift className="h-6 w-6 text-primary" />
          <span className="gradient-text">{t('dailyStack.title')}</span>
        </CardTitle>
        <p className="text-muted-foreground">
          {t('dailyStack.subtitle')}
        </p>
      </CardHeader>
      
      <CardContent className="text-center space-y-6">
        {/* Treasure chest illustration */}
        <div className="relative mx-auto w-48 h-32 mb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-2xl opacity-20 animate-pulse"></div>
          <div className="absolute inset-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
            <div className="text-6xl">💰</div>
          </div>
          {isRevealing && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-yellow-400 animate-spin" />
            </div>
          )}
        </div>

        {hasPlayedToday ? (
          <div className="space-y-4">
            <div className="text-lg font-semibold text-green-500">
              {t('dailyStack.alreadyPlayed')}
            </div>
            <div className="text-3xl font-bold gradient-text">
              ${todayEntry?.reward}
            </div>
            <p className="text-sm text-muted-foreground">
              {t('dailyStack.comeBackTomorrow')}
            </p>
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{t('dailyStack.resetsAt')}</span>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-lg font-semibold">
              {t('dailyStack.readyToPlay')}
            </div>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {t('dailyStack.description')}
            </p>
            
            <Button
              size="lg"
              onClick={() => playMutation.mutate()}
              disabled={playMutation.isPending || isRevealing}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white px-8 py-3 text-lg font-semibold"
            >
              {playMutation.isPending || isRevealing ? (
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 animate-spin" />
                  <span>
                    {isRevealing ? t('dailyStack.revealing') : t('dailyStack.playing')}
                  </span>
                </div>
              ) : (
                t('dailyStack.playNow')
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
