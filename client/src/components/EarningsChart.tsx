import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import { TrendingUp, DollarSign, Calendar } from 'lucide-react';

interface EarningsData {
  totalEarnings: string;
  monthlyEarnings: string;
  transactionCount: number;
}

interface EarningsChartProps {
  data: EarningsData;
}

export function EarningsChart({ data }: EarningsChartProps) {
  const { t } = useTranslation();
  const [animatedTotal, setAnimatedTotal] = useState(0);
  const [animatedMonthly, setAnimatedMonthly] = useState(0);

  useEffect(() => {
    const totalTarget = parseFloat(data.totalEarnings);
    const monthlyTarget = parseFloat(data.monthlyEarnings);
    
    const duration = 1500;
    const frames = 60;
    const totalStep = totalTarget / frames;
    const monthlyStep = monthlyTarget / frames;
    
    let currentFrame = 0;
    
    const animate = () => {
      if (currentFrame < frames) {
        setAnimatedTotal(totalStep * currentFrame);
        setAnimatedMonthly(monthlyStep * currentFrame);
        currentFrame++;
        requestAnimationFrame(animate);
      } else {
        setAnimatedTotal(totalTarget);
        setAnimatedMonthly(monthlyTarget);
      }
    };
    
    animate();
  }, [data.totalEarnings, data.monthlyEarnings]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {t('dashboard.totalEarnings')}
          </CardTitle>
          <DollarSign className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground counter-animate">
            ${animatedTotal.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground">
            {t('dashboard.allTime')}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-500/20 to-green-500/5 border-green-500/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {t('dashboard.monthlyEarnings')}
          </CardTitle>
          <Calendar className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground counter-animate">
            ${animatedMonthly.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground">
            {t('dashboard.last30Days')}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border-orange-500/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {t('dashboard.transactions')}
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {data.transactionCount}
          </div>
          <p className="text-xs text-muted-foreground">
            {t('dashboard.totalTransactions')}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
