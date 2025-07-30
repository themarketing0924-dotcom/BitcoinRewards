import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import type { Store } from '@shared/schema';

interface StoreCardProps {
  store: Store;
  onEarn?: (store: Store) => void;
}

export function StoreCard({ store, onEarn }: StoreCardProps) {
  const { t } = useTranslation();

  return (
    <Card className="card-hover bg-card border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              {store.logoUrl ? (
                <img
                  src={store.logoUrl}
                  alt={store.name}
                  className="w-8 h-8 object-contain"
                />
              ) : (
                <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                  <span className="text-xs font-bold text-muted-foreground">
                    {store.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{store.name}</h3>
              <p className="text-sm text-primary font-medium">
                {t('stores.upTo')} {store.cashbackRate}%
              </p>
            </div>
          </div>
          
          {store.featured && (
            <Badge variant="secondary" className="bg-primary/20 text-primary">
              {t('stores.featured')}
            </Badge>
          )}
        </div>

        {store.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {store.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            {store.maxCashback && (
              <span>{t('stores.maxCashback')}: ${store.maxCashback}</span>
            )}
          </div>
          
          <Button
            size="sm"
            onClick={() => onEarn?.(store)}
            className="bg-primary hover:bg-primary/90"
          >
            {t('stores.earn')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
