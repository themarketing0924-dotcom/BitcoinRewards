import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Mail, 
  Bitcoin, 
  DollarSign, 
  Copy,
  Info,
  Lock,
  Check,
  CreditCard
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProfileSettings() {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  
  // Form state
  const [profile, setProfile] = useState({
    firstName: (user as any)?.firstName || "",
    lastName: (user as any)?.lastName || "",
    email: (user as any)?.email || "enzactakr@gmail.com",
    satStag: "$captain1004",
    displayUnits: "bitcoin", // bitcoin or cash
    digitalWalletTier: "토요일 $",
    bitcoinTier: "비트코인! β"
  });

  const handleSaveProfile = () => {
    toast({
      title: t('settings.profileSaved', '계정이 업데이트되었습니다'),
      description: t('settings.profileSavedDesc', '변경사항이 성공적으로 저장되었습니다'),
    });
    setIsEditing(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: t('common.copied', '복사됨'),
      description: t('common.copiedToClipboard', '클립보드에 복사되었습니다'),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              {t('settings.loginRequired', '로그인이 필요합니다')}
            </h2>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="w-full"
            >
              {t('auth.login', '로그인')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Purple Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">BitBack</h1>
            <div className="text-right">
              <Button 
                variant="outline" 
                className="text-purple-600 border-white bg-white hover:bg-gray-100"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? t('common.cancel', '취소') : t('settings.editProfile', '내 정보 복사')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-gray-100 dark:bg-gray-900 border-b">
        <div className="max-w-4xl mx-auto px-4">
          <Tabs defaultValue="settings" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-transparent">
              <TabsTrigger 
                value="settings" 
                className="data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-purple-600"
              >
                {t('nav.settings', '설정')}
              </TabsTrigger>
              <TabsTrigger value="cards">
                {t('nav.linkedCards', '연결된 카드')}
              </TabsTrigger>
              <TabsTrigger value="referrals">
                {t('nav.referrals', '지인하다')}
              </TabsTrigger>
              <TabsTrigger value="purchases">
                {t('nav.purchases', '구입')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="settings" className="mt-8 pb-8">
              <div className="space-y-8">
                {/* Profile Settings Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {t('settings.profileSettings', '프로필 설정')}
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setIsEditing(!isEditing)}
                      >
                        {isEditing ? t('common.cancel', '취소') : t('settings.editProfile', '내 정보 복사')}
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Name Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">
                          {t('profile.firstName', '이름')}
                          <span className="text-muted-foreground ml-2">{t('profile.optional', '전송에 필요함')}</span>
                        </Label>
                        <Input
                          id="firstName"
                          value={profile.firstName}
                          onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                          disabled={!isEditing}
                          placeholder={t('profile.firstNamePlaceholder', '이름')}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">
                          {t('profile.lastName', '성')}
                          <span className="text-muted-foreground ml-2">{t('profile.optional', '전송에 필요함')}</span>
                        </Label>
                        <Input
                          id="lastName"
                          value={profile.lastName}
                          onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                          disabled={!isEditing}
                          placeholder={t('profile.lastNamePlaceholder', '성')}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {isEditing && (
                      <div className="flex gap-3">
                        <Button 
                          onClick={handleSaveProfile}
                          className="bg-purple-600 hover:bg-purple-700"
                        >
                          {t('settings.saveChanges', '계정 업데이트')}
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                        >
                          {t('settings.resetPassword', '비밀번호 재설정')}
                        </Button>
                      </div>
                    )}

                    <Separator />

                    {/* Security Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">{t('settings.security', '보안')}</h3>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">
                          {t('profile.email', '이메일')}
                        </Label>
                        <div className="flex items-center gap-2">
                          <Input
                            id="email"
                            type="email"
                            value={profile.email}
                            disabled
                            className="flex-1"
                          />
                          <Check className="h-5 w-5 text-green-500" />
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="bg-purple-600 text-white hover:bg-purple-700"
                        >
                          {t('settings.changeEmail', '이메일 업데이트')}
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    {/* SATSTAG Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Label className="text-lg font-semibold">SATSTAG</Label>
                        <Info className="h-4 w-4 text-muted-foreground" />
                      </div>
                      
                      <div className="border-2 border-dashed border-purple-300 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-purple-600">{profile.satStag}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(profile.satStag)}
                          >
                            {t('common.copy', '복사')}
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Reward Settings */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">{t('settings.rewards', '보상')}</h3>
                      
                      <div className="space-y-2">
                        <Label>{t('settings.rewardPreference', '보상 선호도')}</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            value="Bitcoin"
                            disabled
                            className="flex-1"
                          />
                          <Lock className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span>{t('settings.displayAmount', '디스플레이 장치')}</span>
                          <span className="text-sm text-muted-foreground">
                            {t('settings.currentAmount', '예: $21,000 = 0.00021 ฿')}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <Button 
                            variant="outline"
                            className="bg-purple-600 text-white border-purple-600"
                          >
                            <DollarSign className="h-4 w-4 mr-2" />
                            {profile.digitalWalletTier}
                          </Button>
                          <Button variant="outline">
                            <Bitcoin className="h-4 w-4 mr-2" />
                            {profile.bitcoinTier}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="cards" className="mt-8">
              <Card>
                <CardContent className="p-8 text-center">
                  <CreditCard className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {t('cards.noCards', '연결된 카드 없음')}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {t('cards.addCard', '캐시백을 받으려면 카드를 연결하세요')}
                  </p>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    {t('cards.addFirst', '첫 번째 카드 추가')}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="referrals" className="mt-8">
              <Card>
                <CardContent className="p-8 text-center">
                  <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {t('referrals.title', '친구 초대하기')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('referrals.description', '친구를 초대하고 보상을 받으세요')}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="purchases" className="mt-8">
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="h-16 w-16 text-muted-foreground mx-auto mb-4">📦</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {t('purchases.title', '구매 내역')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('purchases.description', '구매 내역이 여기에 표시됩니다')}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}