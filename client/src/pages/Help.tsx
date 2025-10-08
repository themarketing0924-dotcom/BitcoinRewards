import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft, 
  HelpCircle, 
  Search, 
  Mail,
  Shield,
  Wallet,
  Store,
  Smartphone,
  Globe,
  Gift,
  CreditCard,
  Clock,
  Lock,
  Coins,
  Chrome,
  Users,
  TrendingUp,
  Database
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
  icon: any;
  category: string;
}

export default function Help() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const faqItems: FAQItem[] = [
    {
      category: "basics",
      icon: HelpCircle,
      question: "BitBack이란 무엇인가요?",
      answer: "BitBack은 온라인 쇼핑 시 비트코인 보상을 받을 수 있는 혁신적인 리워드 플랫폼입니다. 파트너 스토어에서 쇼핑하면 구매 금액의 일정 비율을 비트코인으로 돌려받을 수 있습니다. 별도의 추가 비용 없이 평소처럼 쇼핑하기만 하면 자동으로 비트코인이 적립됩니다."
    },
    {
      category: "basics",
      icon: Gift,
      question: "BitBack으로 보상을 받으려면 어떻게 시작하나요?",
      answer: "시작하기는 매우 간단합니다. 1) BitBack 계정을 생성하고, 2) 브라우저 확장 프로그램을 설치하거나 모바일 앱을 다운로드하고, 3) 파트너 스토어에서 쇼핑하면 자동으로 비트코인 보상이 적립됩니다. 비트코인 지갑이 없어도 시작할 수 있으며, 출금 시 지갑을 연결하면 됩니다."
    },
    {
      category: "basics",
      icon: Wallet,
      question: "비트코인 지갑이 필요한가요?",
      answer: "처음 시작할 때는 비트코인 지갑이 필요하지 않습니다. BitBack 계정에 보상이 자동으로 적립되며, 출금을 원하실 때 비트코인 지갑 주소를 연결하시면 됩니다. 지갑은 Coinbase, Binance, Trust Wallet 등 다양한 옵션을 사용할 수 있습니다."
    },
    {
      category: "rewards",
      icon: Clock,
      question: "보상은 언제 받나요?",
      answer: "보상은 구매가 확정된 후 지급됩니다. 일반적으로 구매 후 30~90일 이내에 보상이 적립되며, 스토어마다 처리 시간이 다를 수 있습니다. 반품 기간이 지나고 구매가 최종 확정되면 계정에 비트코인이 적립됩니다. 보상 상태는 대시보드에서 실시간으로 확인할 수 있습니다."
    },
    {
      category: "rewards",
      icon: Coins,
      question: "보상을 출금할 수 있는 시기는 언제인가요?",
      answer: "보상 금액이 최소 출금 금액(0.0001 BTC)에 도달하면 언제든지 출금할 수 있습니다. 출금은 연결된 비트코인 지갑으로 즉시 처리되며, 블록체인 네트워크 상황에 따라 10분~1시간 정도 소요될 수 있습니다."
    },
    {
      category: "rewards",
      icon: CreditCard,
      question: "출금 수수료가 있나요?",
      answer: "BitBack은 출금 수수료를 부과하지 않습니다. 다만 비트코인 네트워크 수수료(가스비)는 사용자가 부담하게 됩니다. 네트워크 수수료는 블록체인 상황에 따라 변동되며, 출금 전에 예상 수수료를 확인할 수 있습니다."
    },
    {
      category: "shopping",
      icon: Store,
      question: "어떤 스토어에서 보상을 받을 수 있나요?",
      answer: "BitBack은 500개 이상의 글로벌 및 국내 파트너 스토어와 제휴하고 있습니다. 패션, 전자제품, 여행, 식품, 뷰티 등 다양한 카테고리의 스토어에서 쇼핑하며 비트코인을 적립할 수 있습니다. 파트너 스토어 목록은 웹사이트와 앱에서 확인하실 수 있으며, 매주 새로운 스토어가 추가됩니다."
    },
    {
      category: "shopping",
      icon: Gift,
      question: "모든 제품이 보상 대상인가요?",
      answer: "대부분의 제품이 보상 대상이지만, 일부 카테고리나 제품은 제외될 수 있습니다. 기프트카드, 특정 세일 제품, 또는 스토어 정책에 따라 제외되는 품목이 있을 수 있습니다. 각 스토어의 상세 페이지에서 보상 정책을 확인하실 수 있습니다."
    },
    {
      category: "shopping",
      icon: CreditCard,
      question: "쿠폰, 프로모 코드, 다른 확장 프로그램과 함께 사용할 수 있나요?",
      answer: "네, 대부분의 경우 쿠폰과 프로모 코드를 함께 사용할 수 있습니다. 다만 다른 캐시백 확장 프로그램과는 동시에 사용할 수 없으며, BitBack을 우선적으로 활성화해야 보상이 정상적으로 적립됩니다. 할인과 비트코인 보상을 동시에 받을 수 있어 더욱 경제적입니다."
    },
    {
      category: "shopping",
      icon: Database,
      question: "쇼핑 내역은 어디서 확인할 수 있나요?",
      answer: "모든 쇼핑 내역은 대시보드의 '활동 내역' 섹션에서 확인할 수 있습니다. 구매 날짜, 스토어명, 구매 금액, 보상 금액, 적립 상태 등을 한눈에 볼 수 있으며, 기간별, 스토어별로 필터링하여 조회할 수 있습니다."
    },
    {
      category: "technical",
      icon: Smartphone,
      question: "모바일에서도 보상을 받을 수 있나요?",
      answer: "네, BitBack 모바일 앱(iOS, Android)을 통해 모바일에서도 쇼핑하며 비트코인을 적립할 수 있습니다. 앱에서 파트너 스토어를 선택하고 쇼핑하면 데스크톱과 동일하게 보상이 적립됩니다. 앱 스토어에서 'BitBack'을 검색하여 다운로드하세요."
    },
    {
      category: "technical",
      icon: Chrome,
      question: "어떤 브라우저를 지원하나요?",
      answer: "BitBack은 Chrome, Edge, Firefox, Brave 등 주요 브라우저를 모두 지원합니다. 각 브라우저의 확장 프로그램 스토어에서 'BitBack'을 검색하여 설치할 수 있습니다. 최상의 경험을 위해 브라우저를 최신 버전으로 유지하시기 바랍니다."
    },
    {
      category: "technical",
      icon: Globe,
      question: "Brave 브라우저를 사용할 수 있나요?",
      answer: "네, BitBack은 Brave 브라우저를 완벽하게 지원합니다. Brave는 프라이버시를 중시하는 사용자에게 좋은 선택이며, BitBack 확장 프로그램을 설치하면 다른 브라우저와 동일하게 비트코인 보상을 받을 수 있습니다."
    },
    {
      category: "security",
      icon: Shield,
      question: "BitBack은 안전하고 보안이 유지되나요?",
      answer: "네, BitBack은 업계 최고 수준의 보안을 유지합니다. 256비트 SSL 암호화로 모든 데이터를 보호하며, 개인 정보는 절대 제3자와 공유되지 않습니다. 또한 귀하의 비트코인은 안전한 콜드 월렛에 보관되며, 정기적인 보안 감사를 실시합니다."
    },
    {
      category: "security",
      icon: Lock,
      question: "어떤 데이터가 저장되나요?",
      answer: "BitBack은 보상 적립에 필요한 최소한의 데이터만 수집합니다. 쇼핑 정보(구매 날짜, 금액, 스토어), 계정 정보(이메일, 지갑 주소), 그리고 기본적인 사용 통계만 저장됩니다. 개인 식별 정보는 암호화되어 안전하게 보관되며, 개인정보처리방침에서 자세한 내용을 확인할 수 있습니다."
    },
    {
      category: "security",
      icon: HelpCircle,
      question: "확장 프로그램이 왜 많은 권한을 요구하나요?",
      answer: "BitBack 확장 프로그램은 쇼핑 시 자동으로 보상을 적립하기 위해 특정 권한이 필요합니다. 파트너 스토어 방문 감지, 구매 정보 확인, 보상 알림 표시 등을 위한 권한이며, 절대 개인 정보를 무단으로 수집하거나 공유하지 않습니다. 모든 권한은 보상 제공에 필수적인 것들입니다."
    },
    {
      category: "account",
      icon: Mail,
      question: "지원팀에 어떻게 연락하나요?",
      answer: "지원이 필요하시면 언제든지 연락주세요. 이메일(support@bitback.com), 라이브 채팅(웹사이트 우측 하단), 또는 앱 내 고객센터를 통해 문의하실 수 있습니다. 평일 09:00-18:00(KST) 운영하며, 평균 응답 시간은 24시간 이내입니다."
    },
    {
      category: "account",
      icon: Shield,
      question: "확장 프로그램을 삭제하거나 컴퓨터가 고장나면 어떻게 되나요?",
      answer: "걱정하지 마세요! 귀하의 보상은 BitBack 계정에 안전하게 저장됩니다. 확장 프로그램을 삭제하거나 컴퓨터를 바꾸더라도 계정에 로그인하면 모든 보상을 확인하고 출금할 수 있습니다. 계정 정보(이메일/비밀번호)만 기억하시면 됩니다."
    },
    {
      category: "account",
      icon: TrendingUp,
      question: "지갑 잔액이 변동하는 이유는 무엇인가요?",
      answer: "비트코인 가격은 실시간으로 변동됩니다. BitBack 대시보드에 표시되는 원화(KRW) 또는 달러(USD) 금액은 현재 비트코인 시세를 반영하여 계산됩니다. 보유한 비트코인(BTC) 수량은 변하지 않지만, 법정화폐 기준 가치는 시장 상황에 따라 오르거나 내릴 수 있습니다."
    },
    {
      category: "other",
      icon: Globe,
      question: "해외 사용자도 이용할 수 있나요?",
      answer: "네, BitBack은 글로벌 서비스입니다. 한국뿐만 아니라 미국, 유럽, 아시아 등 전 세계에서 이용할 수 있습니다. 다만 일부 스토어는 특정 국가에서만 이용 가능할 수 있으며, 각 스토어의 배송 정책을 확인하시기 바랍니다."
    },
    {
      category: "other",
      icon: Gift,
      question: "쇼핑 외에 다른 방법으로도 보상을 받을 수 있나요?",
      answer: "네, 여러 방법으로 추가 보상을 받을 수 있습니다. 친구 추천 프로그램(추천인과 피추천인 모두 보너스), 특별 프로모션 참여, 데일리 미션 완료, 소셜 미디어 이벤트 등을 통해 비트코인을 더 적립할 수 있습니다. 앱과 웹사이트에서 최신 이벤트를 확인하세요."
    },
    {
      category: "other",
      icon: Users,
      question: "우리 회사도 BitBack과 파트너십을 맺을 수 있나요?",
      answer: "물론입니다! BitBack은 항상 새로운 파트너를 환영합니다. 파트너십을 통해 신규 고객 유치, 매출 증대, 브랜드 인지도 향상 등의 효과를 기대할 수 있습니다. 파트너십 문의는 partners@bitback.com으로 연락주시거나 웹사이트의 파트너 신청 양식을 작성해 주세요."
    },
    {
      category: "other",
      icon: CreditCard,
      question: "카드 부스트란 무엇인가요?",
      answer: "카드 부스트는 특정 신용카드나 체크카드를 연결하면 추가 보상을 받을 수 있는 프로그램입니다. 파트너 카드사와 제휴하여 기본 보상에 추가로 최대 5%의 비트코인을 더 적립할 수 있습니다. 설정에서 카드를 연결하고 부스트 혜택을 활성화하세요."
    }
  ];

  const categories = [
    { id: "all", name: "전체", icon: HelpCircle },
    { id: "basics", name: "기본 정보", icon: HelpCircle },
    { id: "rewards", name: "보상 & 출금", icon: Coins },
    { id: "shopping", name: "쇼핑 & 적립", icon: Store },
    { id: "technical", name: "기술 지원", icon: Smartphone },
    { id: "security", name: "보안 & 개인정보", icon: Shield },
    { id: "account", name: "계정 관리", icon: Wallet },
    { id: "other", name: "기타", icon: Gift }
  ];

  const filteredFAQs = faqItems.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-blue-600/10 to-purple-600/10 dark:from-primary/20 dark:via-blue-600/20 dark:to-purple-600/20 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-6">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.history.back()}
              className="mr-4"
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              뒤로가기
            </Button>
          </div>
          <div className="text-center">
            <HelpCircle className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              도움말 센터
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              BitBack 이용에 대한 모든 것을 알려드립니다
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="궁금한 내용을 검색하세요..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg bg-background/80 backdrop-blur-sm border-primary/20 focus:border-primary"
                  data-testid="input-search"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2"
                  data-testid={`button-category-${category.id}`}
                >
                  <Icon className="h-4 w-4" />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">
              자주 묻는 질문 ({filteredFAQs.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredFAQs.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {filteredFAQs.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <AccordionItem 
                      key={index} 
                      value={`item-${index}`}
                      className="border-b border-border/50 last:border-0"
                    >
                      <AccordionTrigger className="hover:no-underline py-6 text-left">
                        <div className="flex items-start gap-4 pr-4">
                          <Icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                          <span className="font-semibold text-foreground">{item.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-6 pl-9 pr-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {item.answer}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            ) : (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  검색 결과가 없습니다. 다른 키워드로 시도해보세요.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Contact Support */}
        <Card className="mt-8 bg-gradient-to-r from-primary/5 to-blue-600/5 dark:from-primary/10 dark:to-blue-600/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-6 w-6 text-primary" />
              추가 도움이 필요하신가요?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              원하는 답변을 찾지 못하셨나요? 저희 지원팀이 도와드리겠습니다.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-background/80 backdrop-blur-sm rounded-lg border border-border/50">
                <Mail className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-semibold mb-1 text-foreground">이메일</h4>
                <p className="text-sm text-muted-foreground">support@bitback.com</p>
              </div>
              <div className="p-4 bg-background/80 backdrop-blur-sm rounded-lg border border-border/50">
                <HelpCircle className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-semibold mb-1 text-foreground">라이브 채팅</h4>
                <p className="text-sm text-muted-foreground">웹사이트 우측 하단</p>
              </div>
              <div className="p-4 bg-background/80 backdrop-blur-sm rounded-lg border border-border/50">
                <Clock className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-semibold mb-1 text-foreground">운영 시간</h4>
                <p className="text-sm text-muted-foreground">평일 09:00-18:00 KST</p>
              </div>
            </div>
            <Button 
              className="w-full md:w-auto" 
              size="lg"
              data-testid="button-contact-support"
            >
              <Mail className="h-4 w-4 mr-2" />
              지원팀에 문의하기
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
