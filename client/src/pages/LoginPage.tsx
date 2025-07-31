import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Mail, Check } from "lucide-react";

export default function LoginPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("signin");
  const [email, setEmail] = useState("");
  const [showEmailSent, setShowEmailSent] = useState(false);

  const handleSendSignInLink = () => {
    if (email.trim()) {
      setShowEmailSent(true);
    }
  };

  const handleReplitAuth = () => {
    window.location.href = '/api/login';
  };

  if (showEmailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-600 to-purple-700 flex items-center justify-center p-4">
        <Card className="w-full max-w-md mx-auto">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <button 
                onClick={() => setShowEmailSent(false)}
                className="absolute top-4 left-4 p-2 text-gray-600 hover:text-gray-800"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <div className="relative">
                    <Mail className="h-8 w-8 text-purple-600" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-gray-900">
                  {t('login.checkEmailTitle', '로그인하려면 이메일을 확인하세요')}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  <span className="font-medium">{email}</span>
                  {t('login.checkEmailDesc', '으로 보낸 이메일의 링크를 클릭해 로그인하세요. 이메일을 받지 못한 경우 스팸 폴더를 확인해 보세요.')}
                </p>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setShowEmailSent(false)}
              >
                {t('login.resendEmail', '이메일 재전송')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-600 to-purple-700">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Logo Area */}
          <div className="text-center mb-8">
            <h1 className="text-white text-2xl font-bold">lolli</h1>
          </div>

          {/* Main Login Card */}
          <Card className="w-full">
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                {/* Tab Headers */}
                <div className="border-b border-gray-200">
                  <TabsList className="grid w-full grid-cols-2 bg-transparent h-auto">
                    <TabsTrigger 
                      value="signin" 
                      className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-purple-600 data-[state=active]:text-purple-600 rounded-none py-4 text-base font-medium"
                    >
                      {t('login.signIn', '로그인')}
                    </TabsTrigger>
                    <TabsTrigger 
                      value="signup" 
                      className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-purple-600 data-[state=active]:text-purple-600 rounded-none py-4 text-base font-medium"
                    >
                      {t('login.joinLolli', '롤리에 가입하세요')}
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Sign In Tab */}
                <TabsContent value="signin" className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {t('login.welcomeBack', '환영합니다!')}
                    </h2>
                    <p className="text-gray-600">
                      {t('login.signInExisting', '기존 계정에 로그인하세요')}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Input
                      type="email"
                      placeholder={t('login.emailPlaceholder', '이메일 주소를 입력하세요')}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12"
                    />
                    
                    <Button 
                      onClick={handleSendSignInLink}
                      className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      {t('login.sendSignInLink', '로그인 링크 보내기')}
                    </Button>

                    <Button 
                      variant="link" 
                      className="w-full text-purple-600 hover:text-purple-700"
                      onClick={handleReplitAuth}
                    >
                      {t('login.signInWithPassword', '비밀번호로 로그인')}
                    </Button>
                  </div>
                </TabsContent>

                {/* Sign Up Tab */}
                <TabsContent value="signup" className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-xl font-bold text-gray-900">
                      {t('login.joinLolliTitle', 'Lolli에 가입하여 수익을 올리세요')}
                    </h2>
                    <p className="text-gray-600">
                      {t('login.joinLolliSubtitle', '오늘 무료 보상을 받으세요!')}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Input
                      type="email"
                      placeholder={t('login.emailPlaceholder', '이메일 주소를 입력하세요')}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12"
                    />
                    
                    <Button 
                      onClick={handleSendSignInLink}
                      className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      {t('login.getStarted', '계속하다')}
                    </Button>

                    <div className="text-xs text-gray-500 text-center leading-relaxed">
                      {t('login.termsAgreement', '가입함으로써, 저는 Lolli의')} {' '}
                      <a href="/terms" className="text-purple-600 underline">
                        {t('login.serviceTerms', '서비스 약관')}
                      </a>
                      {' '}{t('login.and', '및')}{' '}
                      <a href="/privacy" className="text-purple-600 underline">
                        {t('login.privacyPolicy', '개인정보 처리방침')}
                      </a>
                      {' '}{t('login.agree', '에 동의합니다.')}
                    </div>

                    <div className="text-center">
                      <span className="text-gray-600">{t('login.notInUS', '미국에 없나요?')} </span>
                      <button 
                        onClick={handleReplitAuth}
                        className="text-purple-600 hover:text-purple-700 underline"
                      >
                        {t('login.registerHere', '대기자 명단에 가입하세요')}
                      </button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}