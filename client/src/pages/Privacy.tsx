import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Calendar, Lock, Eye, Database, UserCheck } from "lucide-react";

export default function Privacy() {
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
            <Shield className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('privacy.title', '개인정보 보호정책')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('privacy.subtitle', 'BitBack이 개인정보를 수집, 이용, 보호하는 방법에 대한 정책')}
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{t('privacy.lastUpdated', '최종 업데이트')}: 2025년 8월 27일</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                <span>{t('privacy.gdprCompliant', 'GDPR 준수')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Section 1: 개인정보 수집 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                {t('privacy.section1.title', '개인정보 수집')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section1.content', 'BitBack은 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다.')}
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('privacy.section1.required', '필수 정보')}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                    <li>{t('privacy.section1.req1', '이름, 이메일 주소')}</li>
                    <li>{t('privacy.section1.req2', '생년월일 (연령 확인)')}</li>
                    <li>{t('privacy.section1.req3', '지갑 주소 (비트코인)')}</li>
                    <li>{t('privacy.section1.req4', '구매 내역 및 캐시백 정보')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('privacy.section1.optional', '선택 정보')}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                    <li>{t('privacy.section1.opt1', '전화번호 (SMS 알림)')}</li>
                    <li>{t('privacy.section1.opt2', '프로필 사진')}</li>
                    <li>{t('privacy.section1.opt3', '선호 카테고리')}</li>
                    <li>{t('privacy.section1.opt4', '마케팅 수신 동의')}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: 개인정보 이용목적 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" />
                {t('privacy.section2.title', '개인정보 이용목적')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section2.content', '수집된 개인정보는 다음 목적으로만 이용됩니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('privacy.section2.item1', '회원가입 및 계정 관리')}</li>
                <li>{t('privacy.section2.item2', '캐시백 서비스 제공 및 리워드 지급')}</li>
                <li>{t('privacy.section2.item3', '고객 지원 및 문의 응답')}</li>
                <li>{t('privacy.section2.item4', '서비스 개선 및 신규 서비스 개발')}</li>
                <li>{t('privacy.section2.item5', '법적 의무 이행 (세법, KYC 등)')}</li>
                <li>{t('privacy.section2.item6', '마케팅 및 프로모션 (동의 시에만)')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 3: 개인정보 보관 및 삭제 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                {t('privacy.section3.title', '개인정보 보관 및 삭제')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section3.content', '개인정보는 수집 목적 달성 후 지체없이 삭제됩니다.')}
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('privacy.section3.retention', '보관기간')}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                    <li>{t('privacy.section3.ret1', '회원정보: 탈퇴 후 즉시 삭제')}</li>
                    <li>{t('privacy.section3.ret2', '거래기록: 5년 (세법)')}</li>
                    <li>{t('privacy.section3.ret3', '로그 데이터: 3개월')}</li>
                    <li>{t('privacy.section3.ret4', '마케팅 동의: 철회 시 즉시 삭제')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('privacy.section3.deletion', '삭제방법')}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                    <li>{t('privacy.section3.del1', '물리적 완전 삭제')}</li>
                    <li>{t('privacy.section3.del2', '암호화 키 삭제')}</li>
                    <li>{t('privacy.section3.del3', '백업 데이터 포함 삭제')}</li>
                    <li>{t('privacy.section3.del4', '삭제 완료 통지')}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: 개인정보 제3자 제공 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-primary" />
                {t('privacy.section4.title', '개인정보 제3자 제공')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section4.content', 'BitBack은 원칙적으로 개인정보를 제3자에게 제공하지 않습니다. 단, 다음의 경우에만 예외적으로 제공할 수 있습니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('privacy.section4.item1', '법령에 의한 요구가 있는 경우')}</li>
                <li>{t('privacy.section4.item2', '수사기관의 수사목적으로 법령에 정해진 절차에 따른 요구가 있는 경우')}</li>
                <li>{t('privacy.section4.item3', '파트너 스토어와의 캐시백 정산 (최소한의 정보)')}</li>
                <li>{t('privacy.section4.item4', '서비스 제공을 위한 필수 업체 (결제, 배송 등)')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 5: 개인정보 보호 조치 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                {t('privacy.section5.title', '개인정보 보호 조치')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section5.content', 'BitBack은 개인정보 보호를 위해 다음과 같은 기술적, 관리적 조치를 취하고 있습니다.')}
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('privacy.section5.technical', '기술적 조치')}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                    <li>{t('privacy.section5.tech1', 'AES-256 암호화')}</li>
                    <li>{t('privacy.section5.tech2', 'HTTPS 보안 통신')}</li>
                    <li>{t('privacy.section5.tech3', '침입 탐지 시스템')}</li>
                    <li>{t('privacy.section5.tech4', '정기적 보안 점검')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">{t('privacy.section5.administrative', '관리적 조치')}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                    <li>{t('privacy.section5.admin1', '접근 권한 최소화')}</li>
                    <li>{t('privacy.section5.admin2', '직원 보안 교육')}</li>
                    <li>{t('privacy.section5.admin3', '개인정보 처리 방침 수립')}</li>
                    <li>{t('privacy.section5.admin4', '개인정보보호책임자 지정')}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 6: 이용자 권리 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-primary" />
                {t('privacy.section6.title', '이용자의 권리')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section6.content', '이용자는 언제든지 다음과 같은 권리를 행사할 수 있습니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('privacy.section6.item1', '개인정보 처리현황 통지 요구')}</li>
                <li>{t('privacy.section6.item2', '개인정보 열람 요구')}</li>
                <li>{t('privacy.section6.item3', '개인정보 정정·삭제 요구')}</li>
                <li>{t('privacy.section6.item4', '개인정보 처리정지 요구')}</li>
                <li>{t('privacy.section6.item5', '손해배상 청구')}</li>
              </ul>
              <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                <p className="text-sm text-foreground">
                  <strong>{t('privacy.section6.exercise', '권리 행사 방법')}:</strong> privacy@bitback.com으로 이메일 또는 계정 설정에서 직접 요청
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 7: 쿠키 정책 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                {t('privacy.section7.title', '쿠키 정책')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {t('privacy.section7.content', 'BitBack은 서비스 개선을 위해 쿠키를 사용합니다.')}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>{t('privacy.section7.item1', '필수 쿠키: 로그인 상태 유지, 보안')}</li>
                <li>{t('privacy.section7.item2', '기능 쿠키: 언어 설정, 테마 선택')}</li>
                <li>{t('privacy.section7.item3', '분석 쿠키: 서비스 이용 패턴 분석 (선택)')}</li>
                <li>{t('privacy.section7.item4', '마케팅 쿠키: 맞춤형 광고 (선택)')}</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                {t('privacy.section7.note', '브라우저 설정에서 쿠키 사용을 거부할 수 있으나, 일부 서비스 이용에 제한이 있을 수 있습니다.')}
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {t('privacy.contact.title', '개인정보보호책임자')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t('privacy.contact.content', '개인정보 처리에 관한 문의사항이나 불만처리를 위해 아래로 연락주세요.')}
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>{t('privacy.contact.name', '개인정보보호책임자')}:</strong> 김철수</p>
                <p><strong>Email:</strong> privacy@bitback.com</p>
                <p><strong>{t('privacy.contact.department', '부서')}:</strong> {t('privacy.contact.departmentName', '개인정보보호팀')}</p>
                <p><strong>Phone:</strong> +82-2-1234-5679</p>
              </div>
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-muted-foreground">
                  {t('privacy.contact.complaint', '개인정보 침해신고센터')}: privacy.go.kr (국번없이 182)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}