import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Bitcoin, DollarSign, ArrowUpRight, ArrowDownLeft, Eye, EyeOff, Wallet, TrendingUp, Copy, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WalletData {
  bitcoinBalance: number;
  bitcoinUsdValue: number;
  cashBalance: number;
  totalEarnings: number;
  pendingRewards: number;
  withdrawableAmount: number;
}

export default function WalletBalance() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [showBalance, setShowBalance] = useState(true);
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const { data: walletData, isLoading } = useQuery<WalletData>({
    queryKey: ["/api/wallet/balance"],
    enabled: isAuthenticated,
  });

  const bitcoinPrice = 65000; // Mock current Bitcoin price

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh");
    toast({
      title: t('wallet.addressCopied', '주소가 복사되었습니다'),
      description: t('wallet.addressCopiedDesc', '비트코인 주소가 클립보드에 복사되었습니다'),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background dark:bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Wallet className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              {t('wallet.loginRequired', '로그인이 필요합니다')}
            </h2>
            <p className="text-muted-foreground mb-6">
              {t('wallet.loginRequiredDesc', '지갑 잔액을 확인하려면 로그인해 주세요')}
            </p>
            <Button onClick={() => window.location.href = '/api/login'}>
              {t('wallet.login', '로그인')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background dark:bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted dark:bg-muted/50 rounded mb-4"></div>
                  <div className="h-8 bg-muted dark:bg-muted/50 rounded mb-2"></div>
                  <div className="h-3 bg-muted dark:bg-muted/50 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t('wallet.title', '내 지갑')}</h1>
            <p className="text-muted-foreground">
              {t('wallet.subtitle', '비트코인과 현금 잔액을 관리하세요')}
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setShowBalance(!showBalance)}
            className="gap-2"
          >
            {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showBalance ? t('wallet.hideBalance', '잔액 숨기기') : t('wallet.showBalance', '잔액 보기')}
          </Button>
        </div>

        {/* Balance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Bitcoin Balance */}
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bitcoin className="h-6 w-6 text-orange-500" />
                  <span className="font-medium">{t('wallet.bitcoin', '비트코인')}</span>
                </div>
                <Badge className="bg-orange-500/20 text-orange-500">BTC</Badge>
              </div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold">
                  {showBalance ? '₿ 0.00567123' : '₿ •••••'}
                </div>
                <div className="text-sm text-muted-foreground">
                  {showBalance ? `≈ $${(0.00567123 * bitcoinPrice).toLocaleString()}` : '≈ $•••••'}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-green-500">+2.5%</span>
                  <span className="text-muted-foreground">24h</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cash Balance */}
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-6 w-6 text-green-500" />
                  <span className="font-medium">{t('wallet.cash', '현금')}</span>
                </div>
                <Badge className="bg-green-500/20 text-green-500">USD</Badge>
              </div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold">
                  {showBalance ? '$45.67' : '$•••••'}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t('wallet.availableWithdraw', '출금 가능')}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Total Earnings */}
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  <span className="font-medium">{t('wallet.totalEarnings', '총 수익')}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold">
                  {showBalance ? '$412.34' : '$•••••'}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t('wallet.thisMonth', '이번 달')} {showBalance ? '+$23.45' : '+$•••••'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wallet Management */}
        <Tabs defaultValue="receive" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="receive">{t('wallet.receive', '받기')}</TabsTrigger>
            <TabsTrigger value="send">{t('wallet.send', '보내기')}</TabsTrigger>
            <TabsTrigger value="withdraw">{t('wallet.withdraw', '출금')}</TabsTrigger>
          </TabsList>

          {/* Receive Tab */}
          <TabsContent value="receive">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowDownLeft className="h-5 w-5" />
                  {t('wallet.receiveBitcoin', '비트코인 받기')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('wallet.bitcoinAddress', '비트코인 주소')}
                  </label>
                  <div className="flex gap-2">
                    <Input 
                      value="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" 
                      readOnly 
                      className="font-mono text-xs"
                    />
                    <Button variant="outline" onClick={handleCopyAddress}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {t('wallet.addressWarning', '이 주소로만 비트코인을 보내주세요. 다른 암호화폐를 보내면 손실될 수 있습니다.')}
                  </p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="w-32 h-32 bg-white mx-auto mb-4 rounded-lg flex items-center justify-center">
                    <div className="text-xs text-center text-gray-800">
                      QR Code<br/>Placeholder
                    </div>
                  </div>
                  <p className="text-center text-sm text-muted-foreground">
                    {t('wallet.qrCodeDesc', 'QR 코드를 스캔하여 주소를 복사하세요')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Send Tab */}
          <TabsContent value="send">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowUpRight className="h-5 w-5" />
                  {t('wallet.sendBitcoin', '비트코인 보내기')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('wallet.recipientAddress', '받는 사람 주소')}
                  </label>
                  <Input placeholder="bc1q..." className="font-mono" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('wallet.amount', '금액')}
                  </label>
                  <div className="relative">
                    <Input 
                      placeholder="0.00000000" 
                      className="pr-16"
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                      BTC
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t('wallet.availableBalance', '사용 가능')} ₿ 0.00567123
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('wallet.networkFee', '네트워크 수수료')}
                  </label>
                  <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded">
                    ≈ ₿ 0.00001500 ($0.98)
                  </div>
                </div>

                <Button className="w-full" disabled>
                  {t('wallet.sendTransaction', '거래 보내기')}
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  {t('wallet.sendWarning', '거래를 보내기 전에 주소를 다시 한 번 확인해 주세요.')}
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Withdraw Tab */}
          <TabsContent value="withdraw">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowUpRight className="h-5 w-5" />
                  {t('wallet.withdrawCash', '현금 출금')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('wallet.withdrawMethod', '출금 방법')}
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Button variant="outline" className="h-auto p-4 justify-start">
                      <div className="text-left">
                        <div className="font-medium">PayPal</div>
                        <div className="text-xs text-muted-foreground">즉시 출금</div>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 justify-start">
                      <div className="text-left">
                        <div className="font-medium">{t('wallet.bankTransfer', '계좌 이체')}</div>
                        <div className="text-xs text-muted-foreground">2-3 영업일</div>
                      </div>
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('wallet.withdrawAmount', '출금 금액')}
                  </label>
                  <div className="relative">
                    <Input 
                      placeholder="0.00" 
                      className="pr-16"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                      USD
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t('wallet.minimumWithdraw', '최소 출금')} $5.00 • {t('wallet.available', '사용 가능')} $45.67
                  </p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t('wallet.withdrawalFee', '출금 수수료')}</span>
                    <span>$0.50</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>{t('wallet.youWillReceive', '수령 금액')}</span>
                    <span>${withdrawAmount ? (parseFloat(withdrawAmount) - 0.5).toFixed(2) : '0.00'}</span>
                  </div>
                </div>

                <Button className="w-full" disabled={!withdrawAmount || parseFloat(withdrawAmount) < 5}>
                  {t('wallet.requestWithdrawal', '출금 요청')}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Security Notice */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center mt-1">
                <Bitcoin className="h-4 w-4 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">{t('wallet.securityTitle', '보안 안내')}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {t('wallet.securityDesc', '지갑의 보안을 위해 다음 사항을 확인해 주세요:')}
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• {t('wallet.security1', '2단계 인증을 활성화하세요')}</li>
                  <li>• {t('wallet.security2', '비밀번호를 정기적으로 변경하세요')}</li>
                  <li>• {t('wallet.security3', '의심스러운 활동이 있으면 즉시 신고하세요')}</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}