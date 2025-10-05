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
import { motion, useScroll, useTransform } from 'framer-motion';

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
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary dark:from-primary/30 dark:via-background dark:to-secondary/50"
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        ></motion.div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6 text-balance"
            >
              <span className="text-foreground">
                {t('hero.title.part1')}
              </span>
              <br />
              <motion.span 
                className="gradient-text"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {t('hero.title.part2')}
              </motion.span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            >
              {t('hero.subtitle.part1')}
              <span className="text-green-500 font-semibold"> {t('hero.subtitle.highlight')}</span>
              {t('hero.subtitle.part2')}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg"
                  onClick={() => window.location.href = '/api/login'}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
                >
                  <CreditCard className="mr-2 h-5 w-5" />
                  {t('hero.cta.linkCard')}
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.location.href = '/stores'}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-semibold transition-colors"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {t('hero.cta.addChrome')}
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-sm text-muted-foreground"
            >
              {t('hero.notInUS')}
            </motion.div>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 dark:from-blue-900 dark:via-purple-900 dark:to-indigo-900 text-[#511f86]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6"
            >
              <motion.div 
                className="text-4xl font-bold text-green-500 mb-2 counter-animate"
                whileHover={{ scale: 1.1 }}
              >
                {stats.avgReward}
              </motion.div>
              <div className="text-xl font-semibold text-white mb-1">%</div>
              <div className="text-gray-300">{t('stats.avgReward')}</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6"
            >
              <motion.div 
                className="text-4xl font-bold text-primary mb-2 counter-animate"
                whileHover={{ scale: 1.1 }}
              >
                {t('stats.upTo')} {stats.maxReward}
              </motion.div>
              <div className="text-xl font-semibold text-white mb-1">%</div>
              <div className="text-gray-300">{t('stats.maxReward')}</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6"
            >
              <motion.div 
                className="text-4xl font-bold text-orange-500 mb-2 counter-animate"
                whileHover={{ scale: 1.1 }}
              >
                {stats.storeCount.toLocaleString()}+
              </motion.div>
              <div className="text-gray-300">{t('stats.topStores')}</div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Partner Logos */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-center mb-12"
          >
            {t('partners.title')}
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotate: [0, -2, 2, 0],
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="card-hover bg-card border-border">
                  <CardContent className="p-4 text-center">
                    <motion.div 
                      className="text-3xl mb-2"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {partner.logo}
                    </motion.div>
                    <div className="font-semibold text-sm mb-1">{partner.name}</div>
                    <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                      {t('partners.upTo')} {partner.rate}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center text-muted-foreground max-w-3xl mx-auto"
          >
            {t('partners.description')}
          </motion.p>
        </div>
      </section>
      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 dark:from-blue-900 dark:via-purple-900 dark:to-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4 text-white">{t('howItWorks.title')}</h2>
            <p className="text-xl text-gray-300">{t('howItWorks.subtitle')}</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center p-6"
            >
              <motion.div 
                className="bg-primary/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileInView={{ 
                  y: [0, -10, 0],
                  transition: { 
                    y: { 
                      repeat: Infinity, 
                      duration: 2,
                      ease: "easeInOut"
                    }
                  }
                }}
              >
                <Download className="h-8 w-8 text-primary" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-4 text-white">{t('howItWorks.step1.title')}</h3>
              <p className="text-gray-300">{t('howItWorks.step1.description')}</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center p-6"
            >
              <motion.div 
                className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileInView={{ 
                  y: [0, -10, 0],
                  transition: { 
                    y: { 
                      repeat: Infinity, 
                      duration: 2,
                      delay: 0.3,
                      ease: "easeInOut"
                    }
                  }
                }}
              >
                <ShoppingCart className="h-8 w-8 text-green-500" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-4 text-white">{t('howItWorks.step2.title')}</h3>
              <p className="text-gray-300">{t('howItWorks.step2.description')}</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center p-6"
            >
              <motion.div 
                className="bg-orange-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileInView={{ 
                  y: [0, -10, 0],
                  transition: { 
                    y: { 
                      repeat: Infinity, 
                      duration: 2,
                      delay: 0.6,
                      ease: "easeInOut"
                    }
                  }
                }}
              >
                <Bitcoin className="h-8 w-8 text-orange-500" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-4 text-white">{t('howItWorks.step3.title')}</h3>
              <p className="text-gray-300">{t('howItWorks.step3.description')}</p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Daily Stack */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-primary via-primary to-purple-600 dark:from-primary/90 dark:via-primary/90 dark:to-purple-600/90 text-white dark:text-white border-0 shadow-lg">
              <CardContent className="p-8 md:p-12 text-center">
                <div className="mb-8">
                  <motion.div 
                    className="text-6xl mb-4"
                    whileInView={{ 
                      rotate: [0, 10, -10, 10, 0],
                      scale: [1, 1.1, 1.1, 1.1, 1]
                    }}
                    viewport={{ once: false }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    🎁
                  </motion.div>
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
          </motion.div>
        </div>
      </section>
      {/* Press Mentions */}
      <section className="py-16 bg-gradient-to-l from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/50 dark:via-teal-950/50 dark:to-cyan-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">{t('press.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('press.subtitle')}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-primary/10 dark:bg-primary/20 border-primary/20 dark:border-primary/30">
              <CardContent className="p-8">
                <p className="text-center text-muted-foreground dark:text-muted-foreground mb-6">{t('press.asSeenOn')}</p>
                <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 dark:opacity-70">
                  <motion.div 
                    className="text-2xl font-bold text-foreground"
                    whileHover={{ scale: 1.1, opacity: 1 }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 0.6, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    CNN
                  </motion.div>
                  <motion.div 
                    className="text-xl font-semibold text-foreground"
                    whileHover={{ scale: 1.1, opacity: 1 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 0.7, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    THE WALL STREET JOURNAL
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-foreground"
                    whileHover={{ scale: 1.1, opacity: 1 }}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 0.6, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    Forbes
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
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
