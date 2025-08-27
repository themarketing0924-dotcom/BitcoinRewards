import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Cookie, Settings, BarChart3, Target, Shield, Calendar } from "lucide-react";

export default function Cookies() {
  const { t } = useTranslation();
  const [cookieSettings, setCookieSettings] = useState({
    essential: true, // Always true, cannot be disabled
    functional: true,
    analytics: false,
    marketing: false
  });

  const handleSaveSettings = () => {
    // Save cookie preferences to localStorage
    localStorage.setItem('cookieSettings', JSON.stringify(cookieSettings));
    // Show success message or redirect
    alert(t('cookies.settingsSaved', '쿠키 설정이 저장되었습니다.'));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-blue-600/10 dark:from-primary/20 dark:to-blue-600/20 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-6">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.history.back()}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('common.back', '뒤로가기')}
            </Button>
          </div>
          <div className="text-center">
            <Cookie className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('cookies.title', '쿠키 정책')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('cookies.subtitle', 'BitBack이 쿠키를 사용하는 방법과 관리 방법에 대한 정보')}
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{t('cookies.lastUpdated', '최종 업데이트')}: 2025년 8월 27일</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Cookie Settings */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                {t('cookies.settings.title', '쿠키 설정')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                {t('cookies.settings.description', '아래에서 각 쿠키 카테고리를 관리할 수 있습니다. 필수 쿠키는 서비스 운영을 위해 비활성화할 수 없습니다.')}
              </p>

              {/* Essential Cookies */}
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <h4 className="font-semibold text-foreground">{t('cookies.essential.title', '필수 쿠키')}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.essential.description', '웹사이트 기본 기능을 위해 필요한 쿠키입니다. 보안, 로그인 상태 유지 등에 사용됩니다.')}
                  </p>
                </div>
                <Switch checked={true} disabled className="opacity-50" />
              </div>

              {/* Functional Cookies */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Settings className="h-4 w-4 text-blue-500" />
                    <h4 className="font-semibold text-foreground">{t('cookies.functional.title', '기능 쿠키')}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.functional.description', '언어 설정, 테마 선택 등 사용자 선호사항을 기억하는 쿠키입니다.')}
                  </p>
                </div>
                <Switch 
                  checked={cookieSettings.functional}
                  onCheckedChange={(checked) => 
                    setCookieSettings({...cookieSettings, functional: checked})
                  }
                />
              </div>

              {/* Analytics Cookies */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-purple-500" />
                    <h4 className="font-semibold text-foreground">{t('cookies.analytics.title', '분석 쿠키')}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.analytics.description', '웹사이트 사용 패턴을 분석하여 서비스를 개선하는데 사용되는 쿠키입니다.')}
                  </p>
                </div>
                <Switch 
                  checked={cookieSettings.analytics}
                  onCheckedChange={(checked) => 
                    setCookieSettings({...cookieSettings, analytics: checked})
                  }
                />
              </div>

              {/* Marketing Cookies */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-orange-500" />
                    <h4 className="font-semibold text-foreground">{t('cookies.marketing.title', '마케팅 쿠키')}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.marketing.description', '맞춤형 광고 및 마케팅 콘텐츠 제공을 위해 사용되는 쿠키입니다.')}
                  </p>
                </div>
                <Switch 
                  checked={cookieSettings.marketing}
                  onCheckedChange={(checked) => 
                    setCookieSettings({...cookieSettings, marketing: checked})
                  }
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleSaveSettings} className="flex-1">
                  {t('cookies.saveSettings', '설정 저장')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setCookieSettings({
                    essential: true,
                    functional: false,
                    analytics: false,
                    marketing: false
                  })}
                >
                  {t('cookies.rejectAll', '선택적 쿠키 거부')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* What are Cookies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cookie className="h-5 w-5 text-primary" />
                {t('cookies.what.title', '쿠키란 무엇인가요?')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('cookies.what.content', '쿠키는 웹사이트를 방문할 때 브라우저에 저장되는 작은 텍스트 파일입니다. 쿠키는 웹사이트가 사용자의 브라우저를 인식하고 특정 정보를 기억할 수 있도록 도와줍니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('cookies.what.item1', '로그인 상태 유지')}</li>
                <li>{t('cookies.what.item2', '사용자 선호 설정 기억')}</li>
                <li>{t('cookies.what.item3', '웹사이트 성능 개선')}</li>
                <li>{t('cookies.what.item4', '보안 강화')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Cookie Types */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                {t('cookies.types.title', '쿠키 유형')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('cookies.types.session', '세션 쿠키')}</h4>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.types.sessionDesc', '브라우저를 닫으면 자동으로 삭제되는 임시 쿠키입니다. 로그인 상태 유지 등에 사용됩니다.')}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('cookies.types.persistent', '지속 쿠키')}</h4>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.types.persistentDesc', '설정된 기간 동안 브라우저에 저장되는 쿠키입니다. 사용자 설정 기억 등에 사용됩니다.')}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('cookies.types.firstParty', '자사 쿠키')}</h4>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.types.firstPartyDesc', 'BitBack에서 직접 설정하는 쿠키로, 웹사이트 기본 기능에 사용됩니다.')}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('cookies.types.thirdParty', '제3자 쿠키')}</h4>
                  <p className="text-sm text-muted-foreground">
                    {t('cookies.types.thirdPartyDesc', '외부 서비스(분석 도구, 광고 등)에서 설정하는 쿠키입니다.')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cookie Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                {t('cookies.management.title', '쿠키 관리 방법')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('cookies.management.content', '브라우저 설정을 통해 쿠키를 관리할 수 있습니다.')}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Chrome</h4>
                  <p className="text-sm text-muted-foreground">설정 → 개인정보 및 보안 → 쿠키 및 기타 사이트 데이터</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Firefox</h4>
                  <p className="text-sm text-muted-foreground">설정 → 개인정보 및 보안 → 쿠키 및 사이트 데이터</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Safari</h4>
                  <p className="text-sm text-muted-foreground">환경설정 → 개인정보 → 쿠키 및 웹사이트 데이터</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Edge</h4>
                  <p className="text-sm text-muted-foreground">설정 → 쿠키 및 사이트 권한 → 쿠키 및 저장된 데이터</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Third Party Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                {t('cookies.thirdParty.title', '제3자 서비스')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('cookies.thirdParty.content', 'BitBack은 다음과 같은 제3자 서비스를 사용할 수 있습니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li><strong>Google Analytics:</strong> {t('cookies.thirdParty.analytics', '웹사이트 이용 통계 분석')}</li>
                <li><strong>Facebook Pixel:</strong> {t('cookies.thirdParty.facebook', '맞춤형 광고 및 전환 추적')}</li>
                <li><strong>Hotjar:</strong> {t('cookies.thirdParty.hotjar', '사용자 행동 분석 및 피드백')}</li>
                <li><strong>Intercom:</strong> {t('cookies.thirdParty.intercom', '고객 지원 채팅')}</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                {t('cookies.thirdParty.note', '각 서비스의 개인정보 보호정책은 해당 서비스 제공업체의 웹사이트에서 확인할 수 있습니다.')}
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cookie className="h-5 w-5" />
                {t('cookies.contact.title', '문의사항')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t('cookies.contact.content', '쿠키 정책에 대한 문의사항이 있으시면 언제든지 연락주세요.')}
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> privacy@bitback.com</p>
                <p><strong>Address:</strong> 서울특별시 강남구 테헤란로 123, BitBack Building</p>
                <p><strong>Phone:</strong> +82-2-1234-5678</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}