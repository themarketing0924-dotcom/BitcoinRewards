import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CreditCard, Plus, Trash2, Shield, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LinkedCard {
  id: string;
  type: 'credit' | 'debit';
  brand: 'visa' | 'mastercard' | 'amex' | 'discover';
  lastFour: string;
  nickname: string;
  isDefault: boolean;
  cashbackRate: number;
  addedDate: string;
}

export default function LinkedCards() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [isAddingCard, setIsAddingCard] = useState(false);
  
  const [newCard, setNewCard] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
    nickname: '',
    zip: ''
  });

  const mockCards: LinkedCard[] = [
    {
      id: '1',
      type: 'credit',
      brand: 'visa',
      lastFour: '4567',
      nickname: '메인 비자 카드',
      isDefault: true,
      cashbackRate: 3.5,
      addedDate: '2024-01-15'
    },
    {
      id: '2',
      type: 'credit',
      brand: 'mastercard',
      lastFour: '8901',
      nickname: '여행용 마스터카드',
      isDefault: false,
      cashbackRate: 2.0,
      addedDate: '2024-03-22'
    }
  ];

  const getBrandIcon = (brand: string) => {
    const brandColors = {
      visa: 'bg-blue-600',
      mastercard: 'bg-red-600',
      amex: 'bg-green-600',
      discover: 'bg-orange-600'
    };
    return brandColors[brand as keyof typeof brandColors] || 'bg-gray-600';
  };

  const handleAddCard = () => {
    toast({
      title: t('cards.cardAdded', '카드가 추가되었습니다'),
      description: t('cards.cardAddedDesc', '새 카드가 성공적으로 연결되었습니다'),
    });
    setIsAddingCard(false);
    setNewCard({
      number: '',
      expiry: '',
      cvv: '',
      name: '',
      nickname: '',
      zip: ''
    });
  };

  const handleRemoveCard = (cardId: string) => {
    toast({
      title: t('cards.cardRemoved', '카드가 제거되었습니다'),
      description: t('cards.cardRemovedDesc', '카드 연결이 해제되었습니다'),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <CreditCard className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              {t('cards.loginRequired', '로그인이 필요합니다')}
            </h2>
            <p className="text-muted-foreground mb-6">
              {t('cards.loginRequiredDesc', '연결된 카드를 관리하려면 로그인해 주세요')}
            </p>
            <Button onClick={() => window.location.href = '/api/login'}>
              {t('cards.login', '로그인')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t('cards.title', '연결된 카드')}</h1>
            <p className="text-muted-foreground">
              {t('cards.subtitle', '캐시백을 받을 수 있는 카드를 관리하세요')}
            </p>
          </div>
          
          <Dialog open={isAddingCard} onOpenChange={setIsAddingCard}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                {t('cards.addCard', '카드 추가')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('cards.addNewCard', '새 카드 추가')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">{t('cards.cardNumber', '카드 번호')}</Label>
                  <Input 
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={newCard.number}
                    onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">{t('cards.expiry', '만료일')}</Label>
                    <Input 
                      id="expiry"
                      placeholder="MM/YY"
                      value={newCard.expiry}
                      onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input 
                      id="cvv"
                      placeholder="123"
                      value={newCard.cvv}
                      onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="cardName">{t('cards.cardholderName', '카드 소유자 이름')}</Label>
                  <Input 
                    id="cardName"
                    placeholder={t('cards.namePlaceholder', '카드에 인쇄된 이름')}
                    value={newCard.name}
                    onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="nickname">{t('cards.nickname', '닉네임 (선택사항)')}</Label>
                  <Input 
                    id="nickname"
                    placeholder={t('cards.nicknamePlaceholder', '예: 메인 카드, 여행용 카드')}
                    value={newCard.nickname}
                    onChange={(e) => setNewCard({ ...newCard, nickname: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="zip">{t('cards.zipCode', '우편번호')}</Label>
                  <Input 
                    id="zip"
                    placeholder="12345"
                    value={newCard.zip}
                    onChange={(e) => setNewCard({ ...newCard, zip: e.target.value })}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button onClick={handleAddCard} className="flex-1">
                    {t('cards.addCard', '카드 추가')}
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddingCard(false)}>
                    {t('cards.cancel', '취소')}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Security Notice */}
        <Card className="mb-8 border-blue-200 bg-blue-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Shield className="h-6 w-6 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">
                  {t('cards.securityTitle', '보안 및 개인정보 보호')}
                </h3>
                <p className="text-sm text-blue-800 mb-3">
                  {t('cards.securityDesc', '모든 카드 정보는 PCI DSS 표준에 따라 암호화되어 안전하게 보관됩니다.')}
                </p>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• {t('cards.security1', '카드 번호는 암호화되어 저장됩니다')}</li>
                  <li>• {t('cards.security2', 'CVV는 저장되지 않습니다')}</li>
                  <li>• {t('cards.security3', '모든 거래는 SSL로 보호됩니다')}</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Linked Cards */}
        <div className="space-y-6">
          {mockCards.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CreditCard className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  {t('cards.noCards', '연결된 카드가 없습니다')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('cards.noCardsDesc', '카드를 추가하여 캐시백을 받기 시작하세요')}
                </p>
                <Button onClick={() => setIsAddingCard(true)} className="gap-2">
                  <Plus className="h-4 w-4" />
                  {t('cards.addFirstCard', '첫 번째 카드 추가')}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {mockCards.map((card) => (
                <Card key={card.id} className={`card-hover ${card.isDefault ? 'ring-2 ring-primary' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-8 ${getBrandIcon(card.brand)} rounded flex items-center justify-center`}>
                          <span className="text-white font-bold text-xs uppercase">
                            {card.brand}
                          </span>
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">
                              •••• •••• •••• {card.lastFour}
                            </span>
                            {card.isDefault && (
                              <Badge className="bg-primary/20 text-primary">
                                {t('cards.default', '기본')}
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {card.nickname || `${card.brand.toUpperCase()} ${card.type === 'credit' ? '신용카드' : '체크카드'}`}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {t('cards.added', '추가됨')}: {new Date(card.addedDate).toLocaleDateString('ko-KR')}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600 mb-1">
                          {card.cashbackRate}% {t('cards.cashback', '캐시백')}
                        </div>
                        <div className="flex gap-2">
                          {!card.isDefault && (
                            <Button variant="outline" size="sm">
                              {t('cards.setDefault', '기본으로 설정')}
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleRemoveCard(card.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Cashback Information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>{t('cards.cashbackInfo', '캐시백 정보')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">{t('cards.howItWorks', '작동 방식')}</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• {t('cards.howItWorks1', '연결된 카드로 파트너 스토어에서 결제')}</li>
                  <li>• {t('cards.howItWorks2', '자동으로 캐시백 적립')}</li>
                  <li>• {t('cards.howItWorks3', '비트코인 또는 현금으로 수령')}</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">{t('cards.tips', '팁')}</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• {t('cards.tip1', '여러 카드를 연결하여 최적의 캐시백률 활용')}</li>
                  <li>• {t('cards.tip2', '기본 카드를 설정하여 편리한 결제')}</li>
                  <li>• {t('cards.tip3', '만료된 카드는 즉시 업데이트')}</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <Card className="mt-6 border-yellow-200 bg-yellow-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1" />
              <div>
                <h3 className="font-semibold text-yellow-900 mb-2">
                  {t('cards.importantNotice', '중요 안내')}
                </h3>
                <p className="text-sm text-yellow-800">
                  {t('cards.noticeDesc', '캐시백을 받으려면 반드시 BitBack을 통해 스토어에 접속한 후 연결된 카드로 결제해야 합니다. 직접 스토어 사이트에서 결제하면 캐시백이 적립되지 않습니다.')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}