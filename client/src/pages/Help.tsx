import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, MessageCircle, Mail, Phone, HelpCircle, CreditCard, Bitcoin, Gift, User, Shield } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function Help() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");

  const faqCategories = [
    { id: 'account', name: t('help.categories.account', '계정'), icon: User },
    { id: 'earning', name: t('help.categories.earning', '수익 창출'), icon: Bitcoin },
    { id: 'payments', name: t('help.categories.payments', '결제'), icon: CreditCard },
    { id: 'rewards', name: t('help.categories.rewards', '리워드'), icon: Gift },
    { id: 'security', name: t('help.categories.security', '보안'), icon: Shield },
  ];

  const faqs: FAQItem[] = [
    {
      id: '1',
      question: t('help.faq.1.question', 'BitBack은 어떻게 작동하나요?'),
      answer: t('help.faq.1.answer', 'BitBack을 통해 파트너 스토어에서 쇼핑하면 구매금액의 일정 비율을 비트코인 또는 현금으로 캐시백 받을 수 있습니다. 먼저 BitBack 계정을 만들고, 원하는 스토어를 선택한 후, 평소처럼 쇼핑하시면 됩니다.'),
      category: 'earning'
    },
    {
      id: '2',
      question: t('help.faq.2.question', '캐시백은 언제 지급되나요?'),
      answer: t('help.faq.2.answer', '대부분의 스토어에서 구매 후 30-90일 내에 캐시백이 지급됩니다. 정확한 지급 시기는 각 스토어의 정책에 따라 다를 수 있습니다.'),
      category: 'earning'
    },
    {
      id: '3',
      question: t('help.faq.3.question', '계정은 어떻게 만드나요?'),
      answer: t('help.faq.3.answer', '홈페이지에서 "가입하기" 버튼을 클릭하고 이메일 주소와 비밀번호를 입력하면 됩니다. 이메일 인증을 완료하면 바로 쇼핑을 시작할 수 있습니다.'),
      category: 'account'
    },
    {
      id: '4',
      question: t('help.faq.4.question', '비트코인 지갑이 필요한가요?'),
      answer: t('help.faq.4.answer', '아니요, BitBack에서 제공하는 지갑을 사용할 수 있습니다. 원한다면 외부 지갑으로 비트코인을 전송할 수도 있습니다.'),
      category: 'payments'
    },
    {
      id: '5',
      question: t('help.faq.5.question', '캐시백이 반영되지 않았어요'),
      answer: t('help.faq.5.answer', '구매 추적이 제대로 되지 않은 경우일 수 있습니다. 고객지원팀에 구매 영수증과 함께 문의해 주시면 확인해 드리겠습니다.'),
      category: 'rewards'
    },
    {
      id: '6',
      question: t('help.faq.6.question', '계정 보안은 어떻게 강화할 수 있나요?'),
      answer: t('help.faq.6.answer', '2단계 인증을 활성화하고, 강력한 비밀번호를 사용하며, 정기적으로 비밀번호를 변경하는 것을 권장합니다.'),
      category: 'security'
    }
  ];

  const filteredFAQs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-blue-600/10 dark:from-primary/20 dark:to-blue-600/20 py-16">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {t('help.title', '도움말 센터')}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('help.subtitle', '궁금한 점이 있으시면 언제든지 문의해 주세요. 빠르고 정확한 답변을 드리겠습니다.')}
          </p>
          
          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input 
              placeholder={t('help.searchPlaceholder', '질문을 검색하세요...')}
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Quick Contact */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {t('help.quickContact', '빠른 문의')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="card-hover cursor-pointer text-center">
              <CardContent className="p-6">
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{t('help.liveChat', '실시간 채팅')}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t('help.liveChatDesc', '즉시 답변받기')}
                </p>
                <Button variant="outline" size="sm">
                  {t('help.startChat', '채팅 시작')}
                </Button>
              </CardContent>
            </Card>
            
            <Card className="card-hover cursor-pointer text-center">
              <CardContent className="p-6">
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{t('help.email', '이메일')}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t('help.emailDesc', '24시간 내 답변')}
                </p>
                <Button variant="outline" size="sm">
                  {t('help.sendEmail', '이메일 보내기')}
                </Button>
              </CardContent>
            </Card>
            
            <Card className="card-hover cursor-pointer text-center">
              <CardContent className="p-6">
                <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{t('help.phone', '전화')}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t('help.phoneDesc', '평일 9-18시')}
                </p>
                <Button variant="outline" size="sm">
                  {t('help.callNow', '전화하기')}
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {t('help.browseCategories', '카테고리별 찾아보기')}
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {faqCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.id} className="card-hover cursor-pointer text-center">
                  <CardContent className="p-4">
                    <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="font-medium text-sm">{category.name}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {t('help.faq', '자주 묻는 질문')}
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border rounded-lg px-4">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-medium">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  {t('help.noResults', '검색 결과가 없습니다. 다른 키워드로 검색해 보세요.')}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Contact Form */}
        <section className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                {t('help.contactForm', '문의하기')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">
                    {t('help.form.name', '이름')}
                  </label>
                  <Input placeholder={t('help.form.namePlaceholder', '이름을 입력하세요')} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">
                    {t('help.form.email', '이메일')}
                  </label>
                  <Input type="email" placeholder={t('help.form.emailPlaceholder', '이메일을 입력하세요')} />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1 block">
                  {t('help.form.subject', '제목')}
                </label>
                <Input placeholder={t('help.form.subjectPlaceholder', '문의 제목을 입력하세요')} />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1 block">
                  {t('help.form.message', '메시지')}
                </label>
                <Textarea 
                  placeholder={t('help.form.messagePlaceholder', '자세한 문의 내용을 입력하세요')}
                  rows={5}
                />
              </div>
              
              <Button className="w-full">
                {t('help.form.submit', '문의 보내기')}
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}