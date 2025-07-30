import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Lock, Bell, Globe, Shield, Smartphone, CreditCard, Trash2, Camera } from "lucide-react";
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
    email: (user as any)?.email || "",
    phone: "",
    timezone: "Asia/Seoul",
    language: i18n.language
  });

  // Notification preferences
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    marketing: true,
    cashback: true,
    security: true
  });

  // Security settings
  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: "30"
  });

  const handleSaveProfile = () => {
    toast({
      title: t('settings.profileSaved', '프로필이 저장되었습니다'),
      description: t('settings.profileSavedDesc', '변경사항이 성공적으로 저장되었습니다'),
    });
    setIsEditing(false);
  };

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
    setProfile({ ...profile, language });
    toast({
      title: t('settings.languageChanged', '언어가 변경되었습니다'),
      description: t('settings.languageChangedDesc', '페이지가 새로운 언어로 표시됩니다'),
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
            <p className="text-muted-foreground mb-6">
              {t('settings.loginRequiredDesc', '설정을 변경하려면 로그인해 주세요')}
            </p>
            <Button onClick={() => window.location.href = '/api/login'}>
              {t('settings.login', '로그인')}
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('settings.title', '계정 설정')}</h1>
          <p className="text-muted-foreground">
            {t('settings.subtitle', '프로필과 환경 설정을 관리하세요')}
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">{t('settings.profile', '프로필')}</TabsTrigger>
            <TabsTrigger value="notifications">{t('settings.notifications', '알림')}</TabsTrigger>
            <TabsTrigger value="security">{t('settings.security', '보안')}</TabsTrigger>
            <TabsTrigger value="preferences">{t('settings.preferences', '환경설정')}</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="space-y-6">
              {/* Profile Picture */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    {t('settings.profilePicture', '프로필 사진')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={(user as any)?.profileImageUrl} />
                      <AvatarFallback className="text-2xl">
                        {(user as any)?.firstName?.charAt(0)}{(user as any)?.lastName?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" className="gap-2">
                        <Camera className="h-4 w-4" />
                        {t('settings.changePicture', '사진 변경')}
                      </Button>
                      <p className="text-sm text-muted-foreground mt-2">
                        {t('settings.pictureDesc', 'JPG, PNG 파일만 업로드 가능 (최대 5MB)')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="h-5 w-5" />
                      {t('settings.personalInfo', '개인 정보')}
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsEditing(!isEditing)}
                    >
                      {isEditing ? t('settings.cancel', '취소') : t('settings.edit', '편집')}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">{t('settings.firstName', '이름')}</Label>
                      <Input 
                        id="firstName"
                        value={profile.firstName}
                        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">{t('settings.lastName', '성')}</Label>
                      <Input 
                        id="lastName"
                        value={profile.lastName}
                        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">{t('settings.email', '이메일')}</Label>
                    <Input 
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      disabled={!isEditing}
                    />
                    <Badge variant="secondary" className="mt-2">
                      {t('settings.verified', '인증됨')}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">{t('settings.phone', '전화번호')}</Label>
                    <Input 
                      id="phone"
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      disabled={!isEditing}
                      placeholder="+82 10-0000-0000"
                    />
                  </div>

                  {isEditing && (
                    <div className="flex gap-2">
                      <Button onClick={handleSaveProfile}>
                        {t('settings.saveChanges', '변경사항 저장')}
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        {t('settings.cancel', '취소')}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  {t('settings.notificationPreferences', '알림 설정')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t('settings.emailNotifications', '이메일 알림')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.emailNotificationsDesc', '중요한 업데이트를 이메일로 받기')}
                      </div>
                    </div>
                    <Switch 
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t('settings.pushNotifications', '푸시 알림')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.pushNotificationsDesc', '브라우저 알림 받기')}
                      </div>
                    </div>
                    <Switch 
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t('settings.smsNotifications', 'SMS 알림')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.smsNotificationsDesc', '문자 메시지로 알림 받기')}
                      </div>
                    </div>
                    <Switch 
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked })}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t('settings.cashbackAlerts', '캐시백 알림')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.cashbackAlertsDesc', '캐시백 적립 시 알림 받기')}
                      </div>
                    </div>
                    <Switch 
                      checked={notifications.cashback}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, cashback: checked })}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t('settings.marketingEmails', '마케팅 이메일')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.marketingEmailsDesc', '프로모션과 특별 혜택 정보 받기')}
                      </div>
                    </div>
                    <Switch 
                      checked={notifications.marketing}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, marketing: checked })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {t('settings.twoFactorAuth', '2단계 인증')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-medium">{t('settings.enable2FA', '2단계 인증 활성화')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.enable2FADesc', '계정 보안을 강화하세요')}
                      </div>
                    </div>
                    <Switch 
                      checked={security.twoFactor}
                      onCheckedChange={(checked) => setSecurity({ ...security, twoFactor: checked })}
                    />
                  </div>
                  
                  {security.twoFactor && (
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Smartphone className="h-4 w-4" />
                        <span className="font-medium">{t('settings.authenticatorApp', '인증 앱')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t('settings.authenticatorAppDesc', 'Google Authenticator 또는 Authy를 사용하여 인증 코드를 생성하세요')}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    {t('settings.passwordSecurity', '비밀번호 및 보안')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Button variant="outline">
                      {t('settings.changePassword', '비밀번호 변경')}
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">
                      {t('settings.lastChanged', '마지막 변경')}: 30일 전
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{t('settings.loginAlerts', '로그인 알림')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('settings.loginAlertsDesc', '새로운 기기에서 로그인 시 알림')}
                      </div>
                    </div>
                    <Switch 
                      checked={security.loginAlerts}
                      onCheckedChange={(checked) => setSecurity({ ...security, loginAlerts: checked })}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <Label>{t('settings.sessionTimeout', '세션 타임아웃')}</Label>
                    <Select value={security.sessionTimeout} onValueChange={(value) => setSecurity({ ...security, sessionTimeout: value })}>
                      <SelectTrigger className="w-full mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15분</SelectItem>
                        <SelectItem value="30">30분</SelectItem>
                        <SelectItem value="60">1시간</SelectItem>
                        <SelectItem value="never">{t('settings.never', '사용 안함')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    {t('settings.languageRegion', '언어 및 지역')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>{t('settings.language', '언어')}</Label>
                    <Select value={profile.language} onValueChange={handleLanguageChange}>
                      <SelectTrigger className="w-full mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ko">한국어</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="ja">日本語</SelectItem>
                        <SelectItem value="zh">中文</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="de">Deutsch</SelectItem>
                        <SelectItem value="pt">Português</SelectItem>
                        <SelectItem value="ru">Русский</SelectItem>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="it">Italiano</SelectItem>
                        <SelectItem value="nl">Nederlands</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>{t('settings.timezone', '시간대')}</Label>
                    <Select value={profile.timezone} onValueChange={(value) => setProfile({ ...profile, timezone: value })}>
                      <SelectTrigger className="w-full mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Seoul">서울 (GMT+9)</SelectItem>
                        <SelectItem value="Asia/Tokyo">도쿄 (GMT+9)</SelectItem>
                        <SelectItem value="America/New_York">뉴욕 (GMT-5)</SelectItem>
                        <SelectItem value="America/Los_Angeles">로스앤젤레스 (GMT-8)</SelectItem>
                        <SelectItem value="Europe/London">런던 (GMT+0)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-600">
                    <Trash2 className="h-5 w-5" />
                    {t('settings.dangerZone', '위험 구역')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-red-200 rounded-lg bg-red-50/50">
                    <div className="font-medium text-red-600 mb-2">
                      {t('settings.deleteAccount', '계정 삭제')}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {t('settings.deleteAccountDesc', '계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.')}
                    </p>
                    <Button variant="destructive" size="sm">
                      {t('settings.deleteAccount', '계정 삭제')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}