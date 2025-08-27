import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Calendar, User, Building } from "lucide-react";

export default function Terms() {
  const { t } = useTranslation();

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
            <FileText className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('terms.title', '이용약관')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('terms.subtitle', 'BitBack 서비스 이용에 관한 약관 및 조건')}
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{t('terms.lastUpdated', '최종 업데이트')}: 2025년 8월 27일</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                <span>BitBack Inc.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Section 1: 서비스 개요 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">1</span>
                {t('terms.section1.title', '서비스 개요')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section1.content', 'BitBack은 온라인 쇼핑 시 캐시백 리워드를 제공하는 플랫폼입니다. 사용자는 파트너 스토어에서 쇼핑할 때 구매 금액의 일정 비율을 비트코인 또는 현금으로 되돌려 받을 수 있습니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('terms.section1.item1', '파트너 스토어를 통한 캐시백 서비스 제공')}</li>
                <li>{t('terms.section1.item2', '비트코인 및 현금 리워드 지급')}</li>
                <li>{t('terms.section1.item3', '사용자 지갑 및 계정 관리')}</li>
                <li>{t('terms.section1.item4', '추천 프로그램 및 프로모션')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 2: 계정 및 회원가입 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">2</span>
                {t('terms.section2.title', '계정 및 회원가입')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section2.content', 'BitBack 서비스 이용을 위해서는 계정 생성이 필요합니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('terms.section2.item1', '만 14세 이상만 회원가입 가능')}</li>
                <li>{t('terms.section2.item2', '정확하고 완전한 정보 제공 의무')}</li>
                <li>{t('terms.section2.item3', '계정 정보의 기밀성 유지 책임')}</li>
                <li>{t('terms.section2.item4', '계정 활동에 대한 전적인 책임')}</li>
                <li>{t('terms.section2.item5', '허위 정보 제공 시 계정 정지 가능')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 3: 캐시백 및 리워드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">3</span>
                {t('terms.section3.title', '캐시백 및 리워드')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section3.content', '캐시백 리워드는 다음 조건에 따라 지급됩니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('terms.section3.item1', 'BitBack을 통해 파트너 스토어 방문 후 구매 완료')}</li>
                <li>{t('terms.section3.item2', '구매 취소, 환불 시 캐시백 차감')}</li>
                <li>{t('terms.section3.item3', '최소 출금 금액: $10')}</li>
                <li>{t('terms.section3.item4', '캐시백 지급까지 30-90일 소요')}</li>
                <li>{t('terms.section3.item5', '비트코인 가격 변동 위험 고지')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 4: 사용자 의무 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">4</span>
                {t('terms.section4.title', '사용자 의무')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section4.content', '서비스 이용 시 다음 사항을 준수해야 합니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('terms.section4.item1', '법령 및 본 약관 준수')}</li>
                <li>{t('terms.section4.item2', '타인의 권리 침해 금지')}</li>
                <li>{t('terms.section4.item3', '허위 정보 제공 금지')}</li>
                <li>{t('terms.section4.item4', '시스템 해킹 또는 남용 금지')}</li>
                <li>{t('terms.section4.item5', '부정한 방법으로 캐시백 획득 시도 금지')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 5: 서비스 제한 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">5</span>
                {t('terms.section5.title', '서비스 제한')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section5.content', '다음의 경우 서비스 이용이 제한될 수 있습니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('terms.section5.item1', '약관 위반 시 계정 정지 또는 탈퇴 처리')}</li>
                <li>{t('terms.section5.item2', '부정 사용 적발 시 리워드 몰수')}</li>
                <li>{t('terms.section5.item3', '시스템 점검 및 업데이트로 인한 일시 중단')}</li>
                <li>{t('terms.section5.item4', '파트너 스토어 정책 변경에 따른 캐시백율 조정')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 6: 면책사항 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">6</span>
                {t('terms.section6.title', '면책사항')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section6.content', 'BitBack은 다음 사항에 대해 책임을 지지 않습니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('terms.section6.item1', '파트너 스토어의 상품 품질 및 배송')}</li>
                <li>{t('terms.section6.item2', '비트코인 가격 변동으로 인한 손실')}</li>
                <li>{t('terms.section6.item3', '사용자의 계정 정보 유출')}</li>
                <li>{t('terms.section6.item4', '네트워크 장애로 인한 서비스 중단')}</li>
                <li>{t('terms.section6.item5', '세법 변경에 따른 세금 문제')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 7: 약관 변경 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">7</span>
                {t('terms.section7.title', '약관 변경')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('terms.section7.content', 'BitBack은 필요에 따라 본 약관을 변경할 수 있으며, 변경 시 30일 전 공지합니다. 변경된 약관에 동의하지 않을 경우 서비스 이용을 중단하고 계정을 삭제할 수 있습니다.')}
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                {t('terms.contact.title', '문의사항')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t('terms.contact.content', '이용약관에 대한 문의사항이 있으시면 언제든지 연락주세요.')}
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> legal@bitback.com</p>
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