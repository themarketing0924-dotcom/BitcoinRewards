import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { StoreCard } from '@/components/StoreCard';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Search, Filter, Star, Grid, List } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import type { Store, StoreCategory } from '@shared/schema';

export default function Stores() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: stores = [], isLoading: storesLoading } = useQuery({
    queryKey: ['/api/stores'],
    retry: false,
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
    retry: false,
  });

  const purchaseMutation = useMutation({
    mutationFn: async ({ storeId, amount }: { storeId: string; amount: number }) => {
      const response = await apiRequest('POST', '/api/transactions', {
        storeId,
        type: 'purchase',
        amount: amount.toString(),
        cashbackAmount: (amount * 0.05).toFixed(2), // 5% sample cashback
        description: `Purchase at store`,
        status: 'completed',
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: t('stores.purchaseSuccess'),
        description: t('stores.cashbackAdded'),
        variant: 'default',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/user/stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/transactions'] });
    },
    onError: (error: Error) => {
      toast({
        title: t('common.error'),
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const filteredStores = (stores as Store[]).filter((store: Store) => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || store.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEarnClick = (store: Store) => {
    if (!isAuthenticated) {
      toast({
        title: t('auth.loginRequired'),
        description: t('auth.loginToEarn'),
        variant: 'destructive',
      });
      setTimeout(() => {
        window.location.href = '/api/login';
      }, 500);
      return;
    }

    // Simulate a purchase for demo purposes
    const sampleAmount = Math.floor(Math.random() * 200) + 20; // $20-$220
    purchaseMutation.mutate({ storeId: store.id, amount: sampleAmount });
    
    // Also open store website
    window.open(store.websiteUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('stores.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('stores.subtitle')}
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t('stores.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-background border border-border rounded-md px-3 py-2 text-sm text-foreground dark:bg-card dark:border-border"
                >
                  <option value="">{t('stores.allCategories')}</option>
                  {(categories as StoreCategory[]).map((category: StoreCategory) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                
                <div className="flex items-center border border-border rounded-md">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Stores Banner */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center">
            <Star className="h-5 w-5 text-yellow-500 mr-2" />
            {t('stores.featured')}
          </h2>
          
          {storesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="loading-pulse h-32 rounded-lg"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {(stores as Store[]).filter((store: Store) => store.featured).slice(0, 3).map((store: Store) => (
                <Card key={store.id} className="bg-gradient-to-r from-primary/20 to-purple-500/20 border-primary/30 dark:from-primary/30 dark:to-purple-500/30 dark:border-primary/40">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl mb-2">⭐</div>
                    <h3 className="font-semibold text-foreground">{store.name}</h3>
                    <p className="text-primary font-medium">
                      {t('stores.upTo')} {store.cashbackRate}%
                    </p>
                    <Button
                      size="sm"
                      className="mt-3"
                      onClick={() => handleEarnClick(store)}
                      disabled={purchaseMutation.isPending}
                    >
                      {t('stores.earn')}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Stores Grid/List */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">
            {t('stores.allStores')} ({filteredStores?.length || 0})
          </h2>
          
          {selectedCategory && (
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Filter className="h-3 w-3" />
              <span>{(categories as StoreCategory[]).find((c: StoreCategory) => c.id === selectedCategory)?.name}</span>
              <button
                onClick={() => setSelectedCategory('')}
                className="ml-1 hover:text-foreground"
              >
                ×
              </button>
            </Badge>
          )}
        </div>

        {storesLoading ? (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {[...Array(9)].map((_, i) => (
              <div key={i} className="loading-pulse h-48 rounded-lg"></div>
            ))}
          </div>
        ) : filteredStores && filteredStores.length > 0 ? (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {filteredStores.map((store: Store) => (
              <StoreCard
                key={store.id}
                store={store}
                onEarn={handleEarnClick}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">{t('stores.noStoresFound')}</p>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}
