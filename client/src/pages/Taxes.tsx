import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Download, FileText, Calculator, AlertTriangle, Info, Calendar, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TaxDocument {
  id: string;
  year: number;
  type: '1099-MISC' | '1099-K' | 'Summary';
  amount: number;
  status: 'available' | 'processing' | 'not_available';
  downloadUrl?: string;
  createdDate: string;
}

export default function Taxes() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [selectedYear, setSelectedYear] = useState("2024");
  
  const [taxInfo, setTaxInfo] = useState({
    ssn: '',
    taxId: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  });

  const mockTaxDocuments: TaxDocument[] = [
    {
      id: '1',
      year: 2024,
      type: '1099-MISC',
      amount: 412.34,
      status: 'processing',
      createdDate: '2025-01-31'
    },
    {
      id: '2',
      year: 2023,
      type: '1099-MISC',
      amount: 1250.67,
      status: 'available',
      downloadUrl: '/tax-documents/2023-1099-misc.pdf',
      createdDate: '2024-01-31'
    },
    {
      id: '3',
      year: 2023,
      type: 'Summary',
      amount: 1250.67,
      status: 'available',
      downloadUrl: '/tax-documents/2023-summary.pdf',
      createdDate: '2024-01-31'
    },
    {
      id: '4',
      year: 2022,
      type: '1099-MISC',
      amount: 892.15,
      status: 'available',
      downloadUrl: '/tax-documents/2022-1099-misc.pdf',
      createdDate: '2023-01-31'
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      available: 'default',
      processing: 'secondary',
      not_available: 'outline'
    };
    
    const labels = {
      available: t('taxes.available', '다운로드 가능'),
      processing: t('taxes.processing', '처리 중'),
      not_available: t('taxes.notAvailable', '사용 불가')
    };

    return (
      <Badge variant={variants[status as keyof typeof variants] as any}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  const handleDownload = (document: TaxDocument) => {
    toast({
      title: t('taxes.downloadStarted', '다운로드가 시작되었습니다'),
      description: t('taxes.downloadDesc', '세금 문서를 다운로드하고 있습니다'),
    });
  };

  const handleUpdateTaxInfo = () => {
    toast({
      title: t('taxes.infoUpdated', '세금 정보가 업데이트되었습니다'),
      description: t('taxes.infoUpdatedDesc', '변경사항이 성공적으로 저장되었습니다'),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Calculator className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              {t('taxes.loginRequired', '로그인이 필요합니다')}
            </h2>
            <p className="text-muted-foreground mb-6">
              {t('taxes.loginRequiredDesc', '세금 문서를 확인하려면 로그인해 주세요')}
            </p>
            <Button onClick={() => window.location.href = '/api/login'}>
              {t('taxes.login', '로그인')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentYearDocs = mockTaxDocuments.filter(doc => doc.year.toString() === selectedYear);
  const totalEarnings = currentYearDocs.reduce((sum, doc) => sum + doc.amount, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('taxes.title', '세금 정보')}</h1>
          <p className="text-muted-foreground">
            {t('taxes.subtitle', '세금 신고에 필요한 문서와 정보를 관리하세요')}
          </p>
        </div>

        {/* Important Notice */}
        <Card className="mb-8 border-blue-200 bg-blue-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Info className="h-6 w-6 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">
                  {t('taxes.importantInfo', '중요한 세금 정보')}
                </h3>
                <p className="text-sm text-blue-800 mb-3">
                  {t('taxes.importantInfoDesc', 'BitBack에서 받은 모든 캐시백과 비트코인 보상은 소득으로 간주될 수 있으며, 세금 신고가 필요할 수 있습니다.')}
                </p>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• {t('taxes.info1', '연간 $600 이상 수령 시 1099-MISC 양식이 발급됩니다')}</li>
                  <li>• {t('taxes.info2', '비트코인 보상은 수령 시점의 공정 시장 가치로 계산됩니다')}</li>
                  <li>• {t('taxes.info3', '세무 전문가와 상담하시기를 권장합니다')}</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="documents" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="documents">{t('taxes.documents', '세금 문서')}</TabsTrigger>
            <TabsTrigger value="summary">{t('taxes.summary', '연간 요약')}</TabsTrigger>
            <TabsTrigger value="settings">{t('taxes.settings', '세금 설정')}</TabsTrigger>
          </TabsList>

          {/* Documents Tab */}
          <TabsContent value="documents">
            <div className="space-y-6">
              {/* Year Selector */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">{t('taxes.selectYear', '연도 선택')}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t('taxes.selectYearDesc', '확인할 세금 연도를 선택하세요')}
                      </p>
                    </div>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                        <SelectItem value="2021">2021</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Documents List */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{selectedYear}년 세금 문서</span>
                    <Badge variant="outline">
                      {currentYearDocs.length} {t('taxes.documents', '문서')}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {currentYearDocs.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        {t('taxes.noDocuments', '해당 연도의 세금 문서가 없습니다')}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentYearDocs.map((document) => (
                        <div key={document.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                              <FileText className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <div className="font-medium">{document.type}</div>
                              <div className="text-sm text-muted-foreground">
                                ${document.amount.toLocaleString()} • {t('taxes.created', '생성됨')}: {document.createdDate}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            {getStatusBadge(document.status)}
                            {document.status === 'available' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDownload(document)}
                                className="gap-2"
                              >
                                <Download className="h-4 w-4" />
                                {t('taxes.download', '다운로드')}
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Summary Tab */}
          <TabsContent value="summary">
            <div className="space-y-6">
              {/* Earnings Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      <span className="font-medium">{t('taxes.totalEarnings', '총 수익')}</span>
                    </div>
                    <div className="text-2xl font-bold">${totalEarnings.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{selectedYear}년</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-5 w-5 text-blue-500" />
                      <span className="font-medium">{t('taxes.reportingThreshold', '신고 기준액')}</span>
                    </div>
                    <div className="text-2xl font-bold">$600</div>
                    <div className="text-sm text-muted-foreground">
                      {totalEarnings >= 600 ? 
                        t('taxes.aboveThreshold', '기준액 초과') : 
                        t('taxes.belowThreshold', '기준액 미만')
                      }
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-5 w-5 text-purple-500" />
                      <span className="font-medium">{t('taxes.form1099', '1099 양식')}</span>
                    </div>
                    <div className="text-2xl font-bold">
                      {totalEarnings >= 600 ? t('taxes.required', '필요') : t('taxes.notRequired', '불필요')}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {totalEarnings >= 600 ? 
                        t('taxes.willReceive', '발급 예정') : 
                        t('taxes.willNotReceive', '발급 안됨')
                      }
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Monthly Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>{selectedYear}년 월별 수익</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 12 }, (_, i) => {
                      const month = i + 1;
                      const earnings = Math.random() * 100; // Mock data
                      return (
                        <div key={month} className="p-4 border rounded-lg">
                          <div className="font-medium mb-1">
                            {month}월
                          </div>
                          <div className="text-xl font-bold text-green-600">
                            ${earnings.toFixed(2)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Tax Advice */}
              <Card className="border-yellow-200 bg-yellow-50/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-yellow-900 mb-2">
                        {t('taxes.taxAdvice', '세무 조언')}
                      </h3>
                      <p className="text-sm text-yellow-800 mb-3">
                        {t('taxes.taxAdviceDesc', '이 정보는 참고용이며, 정확한 세금 신고를 위해서는 세무 전문가와 상담하시기 바랍니다.')}
                      </p>
                      <ul className="text-xs text-yellow-700 space-y-1">
                        <li>• {t('taxes.advice1', '모든 암호화폐 거래와 캐시백은 소득으로 신고해야 할 수 있습니다')}</li>
                        <li>• {t('taxes.advice2', '비트코인의 경우 수령 시점과 매도 시점의 가치 차이도 고려해야 합니다')}</li>
                        <li>• {t('taxes.advice3', '정확한 기록 보관이 중요합니다')}</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>{t('taxes.taxInformation', '세금 정보 설정')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ssn">{t('taxes.ssn', '사회보장번호 (SSN)')}</Label>
                    <Input 
                      id="ssn"
                      type="password"
                      placeholder="XXX-XX-XXXX"
                      value={taxInfo.ssn}
                      onChange={(e) => setTaxInfo({ ...taxInfo, ssn: e.target.value })}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="taxId">{t('taxes.taxId', '납세자 번호 (ITIN)')}</Label>
                    <Input 
                      id="taxId"
                      placeholder="XXX-XX-XXXX"
                      value={taxInfo.taxId}
                      onChange={(e) => setTaxInfo({ ...taxInfo, taxId: e.target.value })}
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-4">{t('taxes.mailingAddress', '우편 주소')}</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">{t('taxes.address', '주소')}</Label>
                      <Input 
                        id="address"
                        placeholder={t('taxes.addressPlaceholder', '상세 주소를 입력하세요')}
                        value={taxInfo.address}
                        onChange={(e) => setTaxInfo({ ...taxInfo, address: e.target.value })}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">{t('taxes.city', '도시')}</Label>
                        <Input 
                          id="city"
                          value={taxInfo.city}
                          onChange={(e) => setTaxInfo({ ...taxInfo, city: e.target.value })}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="state">{t('taxes.state', '주/지역')}</Label>
                        <Select value={taxInfo.state} onValueChange={(value) => setTaxInfo({ ...taxInfo, state: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('taxes.selectState', '주 선택')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CA">California</SelectItem>
                            <SelectItem value="NY">New York</SelectItem>
                            <SelectItem value="TX">Texas</SelectItem>
                            <SelectItem value="FL">Florida</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="zipCode">{t('taxes.zipCode', '우편번호')}</Label>
                        <Input 
                          id="zipCode"
                          value={taxInfo.zipCode}
                          onChange={(e) => setTaxInfo({ ...taxInfo, zipCode: e.target.value })}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="country">{t('taxes.country', '국가')}</Label>
                      <Select value={taxInfo.country} onValueChange={(value) => setTaxInfo({ ...taxInfo, country: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">United States</SelectItem>
                          <SelectItem value="CA">Canada</SelectItem>
                          <SelectItem value="KR">South Korea</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Button onClick={handleUpdateTaxInfo}>
                  {t('taxes.updateInformation', '정보 업데이트')}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}