import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, Filter, Search, ArrowUpRight, ArrowDownLeft, ShoppingBag, Gift, Bitcoin, DollarSign } from "lucide-react";
import { format } from "date-fns";

interface Transaction {
  id: string;
  type: 'cashback' | 'referral' | 'daily_stack' | 'withdrawal' | 'deposit';
  amount: number;
  currency: 'BTC' | 'USD';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  description: string;
  store?: string;
  transactionHash?: string;
}

export default function WalletActivity() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const { data: transactions = [], isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/wallet/transactions"],
    enabled: isAuthenticated,
  });

  const mockTransactions: Transaction[] = [
    {
      id: '1',
      type: 'cashback',
      amount: 0.00045123,
      currency: 'BTC',
      status: 'completed',
      date: '2024-12-28T10:30:00Z',
      description: '프라이스라인에서 쇼핑 캐시백',
      store: '프라이스라인'
    },
    {
      id: '2',
      type: 'daily_stack',
      amount: 0.00012000,
      currency: 'BTC',
      status: 'completed',
      date: '2024-12-28T09:00:00Z',
      description: '데일리 스택 게임 보상'
    },
    {
      id: '3',
      type: 'cashback',
      amount: 15.50,
      currency: 'USD',
      status: 'completed',
      date: '2024-12-27T15:22:00Z',
      description: '울타에서 쇼핑 캐시백',
      store: '울타'
    },
    {
      id: '4',
      type: 'referral',
      amount: 0.00077000,
      currency: 'BTC',
      status: 'completed',
      date: '2024-12-27T11:45:00Z',
      description: '친구 추천 보너스'
    },
    {
      id: '5',
      type: 'withdrawal',
      amount: -25.00,
      currency: 'USD',
      status: 'pending',
      date: '2024-12-26T16:10:00Z',
      description: 'PayPal 출금'
    },
    {
      id: '6',
      type: 'cashback',
      amount: 0.00023450,
      currency: 'BTC',
      status: 'pending',
      date: '2024-12-26T14:30:00Z',
      description: '마스터 & 다이나믹에서 쇼핑 캐시백',
      store: '마스터 & 다이나믹'
    }
  ];

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.store?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || transaction.type === filterType;
    const matchesStatus = filterStatus === 'all' || transaction.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'cashback':
        return ShoppingBag;
      case 'daily_stack':
        return Gift;
      case 'referral':
        return Gift;
      case 'withdrawal':
        return ArrowUpRight;
      case 'deposit':
        return ArrowDownLeft;
      default:
        return Bitcoin;
    }
  };

  const getTransactionTypeLabel = (type: string) => {
    const labels = {
      cashback: t('activity.cashback', '캐시백'),
      daily_stack: t('activity.dailyStack', '데일리 스택'),
      referral: t('activity.referral', '추천 보너스'),
      withdrawal: t('activity.withdrawal', '출금'),
      deposit: t('activity.deposit', '입금')
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: 'default',
      pending: 'secondary',
      failed: 'destructive'
    };
    
    const labels = {
      completed: t('activity.completed', '완료'),
      pending: t('activity.pending', '진행중'),
      failed: t('activity.failed', '실패')
    };

    return (
      <Badge variant={variants[status as keyof typeof variants] as any}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              {t('activity.loginRequired', '로그인이 필요합니다')}
            </h2>
            <p className="text-muted-foreground mb-6">
              {t('activity.loginRequiredDesc', '거래 내역을 확인하려면 로그인해 주세요')}
            </p>
            <Button onClick={() => window.location.href = '/api/login'}>
              {t('activity.login', '로그인')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t('activity.title', '거래 내역')}</h1>
            <p className="text-muted-foreground">
              {t('activity.subtitle', '모든 수익과 거래 기록을 확인하세요')}
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            {t('activity.export', '내보내기')}
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input 
                  placeholder={t('activity.searchPlaceholder', '거래 검색...')}
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder={t('activity.filterType', '거래 유형')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('activity.allTypes', '모든 유형')}</SelectItem>
                  <SelectItem value="cashback">{t('activity.cashback', '캐시백')}</SelectItem>
                  <SelectItem value="daily_stack">{t('activity.dailyStack', '데일리 스택')}</SelectItem>
                  <SelectItem value="referral">{t('activity.referral', '추천 보너스')}</SelectItem>
                  <SelectItem value="withdrawal">{t('activity.withdrawal', '출금')}</SelectItem>
                  <SelectItem value="deposit">{t('activity.deposit', '입금')}</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder={t('activity.filterStatus', '상태')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('activity.allStatuses', '모든 상태')}</SelectItem>
                  <SelectItem value="completed">{t('activity.completed', '완료')}</SelectItem>
                  <SelectItem value="pending">{t('activity.pending', '진행중')}</SelectItem>
                  <SelectItem value="failed">{t('activity.failed', '실패')}</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                {t('activity.dateRange', '날짜 범위')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Bitcoin className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium">{t('activity.totalBitcoin', '총 비트코인')}</span>
              </div>
              <div className="text-lg font-bold">₿ 0.00567123</div>
              <div className="text-xs text-muted-foreground">≈ $368.75</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">{t('activity.totalCash', '총 현금')}</span>
              </div>
              <div className="text-lg font-bold">$45.67</div>
              <div className="text-xs text-muted-foreground">{t('activity.thisMonth', '이번 달')} +$23.45</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <ShoppingBag className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium">{t('activity.totalTransactions', '총 거래')}</span>
              </div>
              <div className="text-lg font-bold">47</div>
              <div className="text-xs text-muted-foreground">{t('activity.thisMonth', '이번 달')} +5</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Gift className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium">{t('activity.pendingRewards', '대기중 보상')}</span>
              </div>
              <div className="text-lg font-bold">$12.34</div>
              <div className="text-xs text-muted-foreground">3 {t('activity.transactions', '건')}</div>
            </CardContent>
          </Card>
        </div>

        {/* Transactions List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{t('activity.recentTransactions', '최근 거래')}</span>
              <Badge variant="outline">
                {filteredTransactions.length} {t('activity.results', '건')}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {filteredTransactions.length === 0 ? (
              <div className="p-8 text-center">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  {t('activity.noTransactions', '조건에 맞는 거래가 없습니다')}
                </p>
              </div>
            ) : (
              <div className="divide-y">
                {filteredTransactions.map((transaction) => {
                  const Icon = getTransactionIcon(transaction.type);
                  const isNegative = transaction.amount < 0;
                  
                  return (
                    <div key={transaction.id} className="p-6 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transaction.type === 'withdrawal' ? 'bg-red-500/20' :
                            transaction.type === 'deposit' ? 'bg-green-500/20' :
                            'bg-primary/20'
                          }`}>
                            <Icon className={`h-5 w-5 ${
                              transaction.type === 'withdrawal' ? 'text-red-500' :
                              transaction.type === 'deposit' ? 'text-green-500' :
                              'text-primary'
                            }`} />
                          </div>
                          
                          <div>
                            <div className="font-medium">{transaction.description}</div>
                            <div className="text-sm text-muted-foreground">
                              {getTransactionTypeLabel(transaction.type)}
                              {transaction.store && ` • ${transaction.store}`}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {format(new Date(transaction.date), 'yyyy.MM.dd HH:mm')}
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className={`font-bold ${isNegative ? 'text-red-500' : 'text-green-500'}`}>
                            {isNegative ? '' : '+'}
                            {transaction.currency === 'BTC' ? '₿ ' : '$'}
                            {Math.abs(transaction.amount).toLocaleString(undefined, {
                              minimumFractionDigits: transaction.currency === 'BTC' ? 8 : 2,
                              maximumFractionDigits: transaction.currency === 'BTC' ? 8 : 2
                            })}
                          </div>
                          <div className="flex items-center gap-2 justify-end mt-1">
                            {getStatusBadge(transaction.status)}
                          </div>
                          {transaction.currency === 'BTC' && (
                            <div className="text-xs text-muted-foreground mt-1">
                              ≈ ${(Math.abs(transaction.amount) * 65000).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {transaction.transactionHash && (
                        <div className="mt-3 pt-3 border-t">
                          <div className="text-xs text-muted-foreground">
                            {t('activity.transactionHash', '거래 해시')}: 
                            <span className="font-mono ml-1">{transaction.transactionHash}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Load More */}
        {filteredTransactions.length > 0 && (
          <div className="text-center mt-6">
            <Button variant="outline">
              {t('activity.loadMore', '더 보기')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}