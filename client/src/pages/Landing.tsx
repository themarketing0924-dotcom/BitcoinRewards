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
  Gift
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

export default function Landing() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    avgReward: 0,
    maxReward: 0,
    storeCount: 0,
  });

  useEffect(() => {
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
    { name: 'Walmart', logo: '🛒', rate: '1%' },
    { name: 'Adidas', logo: '👟', rate: '4%' },
    { name: 'eBay', logo: '🛒', rate: '8%' },
    { name: 'Booking.com', logo: '✈️', rate: '5%' },
    { name: 'Best Buy', logo: '📱', rate: '2%' },
    { name: "Lowe's", logo: '🔨', rate: '2%' },
    { name: "Macy's", logo: '👗', rate: '6%' },
    { name: 'Starbucks', logo: '☕', rate: '4%' },
    { name: 'CVS', logo: '💊', rate: '3%' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section — Apple style: centered, oversized type, minimal chrome */}
      <section className="relative pt-28 pb-24 md:pt-36 md:pb-32 overflow-hidden">
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm md:text-base font-semibold tracking-wide text-primary mb-4"
          >
            BitBack
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight leading-[1.05] text-balance"
          >
            <span className="text-foreground font-extrabold">{t('hero.title.part1')}</span>
            <br />
            <span className="gradient-text font-extrabold">{t('hero.title.part2')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-8 text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium"
          >
            {t('hero.subtitle.part1')}
            <span className="text-foreground font-bold"> {t('hero.subtitle.highlight')}</span>
            {t('hero.subtitle.part2')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              onClick={() => window.location.href = '/api/login'}
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
            >
              <CreditCard className="mr-2 h-5 w-5" />
              {t('hero.cta.linkCard')}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.location.href = '/stores'}
              className="rounded-full border-2 border-foreground/20 text-foreground hover:bg-foreground hover:text-background px-10 py-6 text-lg font-semibold transition-colors"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {t('hero.cta.addChrome')}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-sm text-muted-foreground"
          >
            {t('hero.notInUS')}
          </motion.div>
        </div>
      </section>

      {/* Stats Section — clean, high-contrast, large numerals */}
      <section className="py-24 md:py-32 bg-foreground text-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <motion.div {...fadeUp}>
              <div className="text-6xl md:text-7xl font-bold mb-3 counter-animate">
                {stats.avgReward}<span className="text-3xl md:text-4xl align-top">%</span>
              </div>
              <div className="text-base md:text-lg text-background/60 font-medium">{t('stats.avgReward')}</div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
              <div className="mb-3 counter-animate text-primary flex items-baseline justify-center gap-1">
                <span className="text-2xl md:text-3xl font-semibold">{t('stats.upTo')}</span>
                <span className="text-6xl md:text-7xl font-bold">
                  {stats.maxReward}<span className="text-3xl md:text-4xl align-top">%</span>
                </span>
              </div>
              <div className="text-base md:text-lg text-background/60 font-medium">{t('stats.maxReward')}</div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
              <div className="text-6xl md:text-7xl font-bold mb-3 counter-animate">
                {stats.storeCount.toLocaleString()}+
              </div>
              <div className="text-base md:text-lg text-background/60 font-medium">{t('stats.topStores')}</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="text-4xl md:text-5xl font-bold text-center mb-4 tracking-tight"
          >
            {t('partners.title')}
          </motion.h2>
          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground text-center max-w-2xl mx-auto mb-16"
          >
            {t('partners.description')}
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: (index % 4) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Card className="card-hover bg-card border-border rounded-2xl">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{partner.logo}</div>
                    <div className="font-semibold mb-2">{partner.name}</div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {t('partners.upTo')} {partner.rate}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 md:py-32 bg-secondary/50 dark:bg-secondary/20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{t('howItWorks.title')}</h2>
            <p className="text-lg md:text-xl text-muted-foreground">{t('howItWorks.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              { Icon: Download, color: 'text-primary', bg: 'bg-primary/10', titleKey: 'howItWorks.step1.title', descKey: 'howItWorks.step1.description' },
              { Icon: ShoppingCart, color: 'text-emerald-500', bg: 'bg-emerald-500/10', titleKey: 'howItWorks.step2.title', descKey: 'howItWorks.step2.description' },
              { Icon: Bitcoin, color: 'text-orange-500', bg: 'bg-orange-500/10', titleKey: 'howItWorks.step3.title', descKey: 'howItWorks.step3.description' },
            ].map((step, i) => (
              <motion.div
                key={step.titleKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div className={`${step.bg} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8`}>
                  <step.Icon className={`h-10 w-10 ${step.color}`} />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{t(step.titleKey)}</h3>
                <p className="text-muted-foreground text-lg">{t(step.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Stack */}
      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div {...fadeUp}>
            <Card className="bg-foreground text-background border-0 rounded-3xl overflow-hidden">
              <CardContent className="p-10 md:p-20 text-center">
                <div className="text-6xl mb-6">🎁</div>
                <h2 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight">
                  {t('dailyStack.landing.title')}
                </h2>
                <p className="text-xl md:text-2xl text-background/70 mb-2 font-medium">
                  {t('dailyStack.landing.question')}
                </p>
                <p className="text-background/60 mb-10 text-lg">
                  {t('dailyStack.landing.description')}
                </p>
                <Button
                  size="lg"
                  className="rounded-full bg-background text-foreground hover:bg-background/90 px-10 py-6 text-lg font-semibold transition-colors"
                  onClick={() => window.location.href = '/api/login'}
                >
                  <Gift className="mr-2 h-5 w-5" />
                  {t('dailyStack.landing.cta')}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Press Mentions */}
      <section className="py-24 md:py-32 bg-secondary/50 dark:bg-secondary/20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{t('press.title')}</h2>
            <p className="text-lg md:text-xl text-muted-foreground">{t('press.subtitle')}</p>
          </motion.div>

          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
            <p className="text-center text-muted-foreground mb-8 text-sm uppercase tracking-wider font-semibold">
              {t('press.asSeenOn')}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-50">
              <div className="text-2xl font-bold text-foreground">CNN</div>
              <div className="text-xl font-semibold text-foreground">THE WALL STREET JOURNAL</div>
              <div className="text-2xl font-bold text-foreground">Forbes</div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary dark:bg-primary/95 p-4 md:hidden z-40 backdrop-blur-sm border-t border-primary/20">
        <Button
          className="w-full rounded-full bg-white text-primary hover:bg-white/90 dark:bg-white dark:text-primary dark:hover:bg-white/90 font-semibold py-3 shadow-lg transition-colors"
          onClick={() => window.location.href = '/api/login'}
        >
          {t('hero.cta.getStarted')}
        </Button>
      </div>
    </div>
  );
}
