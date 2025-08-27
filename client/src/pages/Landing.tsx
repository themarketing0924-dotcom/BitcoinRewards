import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  ShoppingCart, 
  Bitcoin, 
  CreditCard, 
  Chrome,
  Sparkles,
  TrendingUp,
  Gift
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Landing() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    avgReward: 0,
    maxReward: 0,
    storeCount: 0,
  });

  useEffect(() => {
    // Animate counters
    const targets = { avgReward: 7, maxReward: 30, storeCount: 25000 };
    const duration = 2000;
    const steps = 60;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setStats({
        avgReward: Math.floor(targets.avgReward * progress),
        maxReward: Math.floor(targets.maxReward * progress),
        storeCount: Math.floor(targets.storeCount * progress),
      });
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setStats(targets);
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, []);

  const partners = [
    { name: 'Nike', logo: '👟', rate: '3%' },
    { name: 'Microsoft', logo: '💻', rate: '5%' },
    { name: 'Sephora', logo: '💄', rate: '4%' },
    { name: 'Staples', logo: '📎', rate: '6%' },
    { name: "Lowe's", logo: '🔨', rate: '2%' },
    { name: 'eBay', logo: '🛒', rate: '8%' },
    { name: 'Groupon', logo: '🎫', rate: '12%' },
    { name: 'Priceline', logo: '✈️', rate: '7%' },
    { name: 'Chewy', logo: '🐕', rate: '3%' },
    { name: 'StubHub', logo: '🎭', rate: '5%' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary dark:from-primary/30 dark:via-background dark:to-secondary/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              <span className="text-foreground">
                {t('hero.title.part1')}
              </span>
              <br />
              <span className="gradient-text">
                {t('hero.title.part2')}
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {t('hero.subtitle.part1')}
              <span className="text-green-500 font-semibold"> {t('hero.subtitle.highlight')}</span>
              {t('hero.subtitle.part2')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg"
                onClick={() => window.location.href = '/api/login'}
                className="bg-primary hover:bg-primary/90 text-primary-foreground dark:bg-primary dark:hover:bg-primary/90 dark:text-primary-foreground px-8 py-4 text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
              >
                <CreditCard className="mr-2 h-5 w-5" />
                {t('hero.cta.linkCard')}
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-primary-foreground px-8 py-4 text-lg font-semibold transition-colors"
              >
                <Chrome className="mr-2 h-5 w-5" />
                {t('hero.cta.addChrome')}
              </Button>
            </div>
            
            <div className="text-sm text-muted-foreground">
              {t('hero.notInUS')}
              <a href="#" className="text-primary hover:text-primary/80 underline ml-1">
                {t('hero.joinWaitlist')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/50 dark:via-indigo-950/50 dark:to-purple-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-green-500 mb-2 counter-animate">
                {stats.avgReward}
              </div>
              <div className="text-xl font-semibold text-foreground mb-1">%</div>
              <div className="text-muted-foreground">{t('stats.avgReward')}</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-primary mb-2 counter-animate">
                {t('stats.upTo')} {stats.maxReward}
              </div>
              <div className="text-xl font-semibold text-foreground mb-1">%</div>
              <div className="text-muted-foreground">{t('stats.maxReward')}</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-500 mb-2 counter-animate">
                {stats.storeCount.toLocaleString()}+
              </div>
              <div className="text-muted-foreground">{t('stats.topStores')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t('partners.title')}
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
            {partners.map((partner, index) => (
              <Card key={partner.name} className="card-hover bg-card border-border">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{partner.logo}</div>
                  <div className="font-semibold text-sm mb-1">{partner.name}</div>
                  <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                    {t('partners.upTo')} {partner.rate}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <p className="text-center text-muted-foreground max-w-3xl mx-auto">
            {t('partners.description')}
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 dark:from-slate-900/50 dark:via-gray-900/50 dark:to-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t('howItWorks.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('howItWorks.subtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Download className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{t('howItWorks.step1.title')}</h3>
              <p className="text-muted-foreground">{t('howItWorks.step1.description')}</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{t('howItWorks.step2.title')}</h3>
              <p className="text-muted-foreground">{t('howItWorks.step2.description')}</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-orange-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bitcoin className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{t('howItWorks.step3.title')}</h3>
              <p className="text-muted-foreground">{t('howItWorks.step3.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Stack */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-primary via-primary to-purple-600 dark:from-primary/90 dark:via-primary/90 dark:to-purple-600/90 text-white dark:text-white border-0 shadow-lg">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="mb-8">
                <div className="text-6xl mb-4">🎁</div>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                {t('dailyStack.landing.title')}
              </h2>
              <p className="text-xl text-blue-100 dark:text-blue-200 mb-2">
                {t('dailyStack.landing.question')}
              </p>
              <p className="text-blue-100 dark:text-blue-200 mb-8">
                {t('dailyStack.landing.description')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 dark:bg-white dark:text-primary dark:hover:bg-white/90 px-8 py-4 font-semibold transition-colors"
                  onClick={() => window.location.href = '/api/login'}
                >
                  <Gift className="mr-2 h-5 w-5" />
                  {t('dailyStack.landing.cta')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Press Mentions */}
      <section className="py-16 bg-gradient-to-l from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/50 dark:via-teal-950/50 dark:to-cyan-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('press.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('press.subtitle')}</p>
          </div>
          
          <Card className="bg-primary/10 dark:bg-primary/20 border-primary/20 dark:border-primary/30">
            <CardContent className="p-8">
              <p className="text-center text-muted-foreground dark:text-muted-foreground mb-6">{t('press.asSeenOn')}</p>
              <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 dark:opacity-70">
                <div className="text-2xl font-bold text-foreground">CNN</div>
                <div className="text-xl font-semibold text-foreground">THE WALL STREET JOURNAL</div>
                <div className="text-2xl font-bold text-foreground">Forbes</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />

      {/* Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary dark:bg-primary/95 p-4 md:hidden z-40 backdrop-blur-sm border-t border-primary/20">
        <Button 
          className="w-full bg-white text-primary hover:bg-white/90 dark:bg-white dark:text-primary dark:hover:bg-white/90 font-semibold py-3 shadow-lg transition-colors"
          onClick={() => window.location.href = '/api/login'}
        >
          {t('hero.cta.getStarted')}
        </Button>
      </div>
    </div>
  );
}
