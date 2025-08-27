import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Calendar, User, Building, CreditCard, Shield, AlertTriangle } from "lucide-react";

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
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('common.back', '뒤로가기')}
            </Button>
          </div>
          <div className="text-center">
            <FileText className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('terms.title', 'Terms and Conditions')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('terms.subtitle', 'Terms and conditions for using our Earn Rewards Program')}
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{t('terms.lastUpdated', 'Last Updated')}: August 27, 2025</span>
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
        {/* Introduction */}
        <Card className="mb-8 border-primary/20">
          <CardContent className="pt-6">
            <p className="text-muted-foreground leading-relaxed">
              BitBack Inc. ("BitBack", "Company", "we", or "us") offers the BitBack Earn Program (the "Program") to allow Members to earn Rewards from Qualifying Activities completed through our websites, applications, and other related properties (collectively, the "BitBack Properties") subject to these terms and conditions ("Agreement"). This Agreement constitutes a legally binding agreement between each individual who enrolls in the Program or otherwise uses any of the BitBack Properties ("Member", "user", or "you").
            </p>
            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
              <p className="text-amber-800 dark:text-amber-200 text-sm">
                <strong>Important Notice:</strong> By enrolling in the Program or using any BitBack Property, you acknowledge that you have read and understood this Agreement and agree to be bound by all of its terms. If you do not agree to these terms, you must immediately cease use of the BitBack Properties.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          {/* Section 1: Your Account */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">1</span>
                <User className="h-5 w-5" />
                {t('terms.section1.title', 'Your Account')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                To become a Member, you must meet certain eligibility requirements and provide authentication information for BitBack to create your Program account.
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Must be at least 18 years old and provide valid authentication information</li>
                <li>Each individual person is limited to one Account</li>
                <li>Account is not a financial account and does not carry USD, cryptocurrency, or fiat balance</li>
                <li>Account records general unsecured commercial obligation for Rewards</li>
                <li>Must provide accurate and complete information during registration</li>
                <li>Responsible for maintaining account security and confidentiality</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 2: BitBack Earn Program */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">2</span>
                <CreditCard className="h-5 w-5" />
                {t('terms.section2.title', 'BitBack Earn Program')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Through the Program, Members can engage with participating retailers, brands, merchants, and other partners ("Program Partners") to complete qualifying activities and earn rewards.
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Earn rewards through qualifying purchases and activities with Program Partners</li>
                <li>Rewards may be provided in cryptocurrency, fiat, cash, gift cards, or credits</li>
                <li>BitBack receives fees from Program Partners for completed activities</li>
                <li>No legal title or security interest in BitBack assets</li>
                <li>Program participation and rewards are at BitBack's sole discretion</li>
                <li>Terms may be updated at any time without notice</li>
              </ul>
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-blue-800 dark:text-blue-200 text-sm">
                  <strong>Card Linked Offers:</strong> You may connect your credit card, debit card, bank account, or crypto wallet to receive rewards for qualifying purchases. It's your responsibility to ensure your payment methods remain active and connected.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Rewards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">3</span>
                <Shield className="h-5 w-5" />
                {t('terms.section3.title', 'Rewards & Redemption')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Rewards are earned through qualifying activities and are subject to specific terms and conditions.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Qualifying for Rewards:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Must be signed in to BitBack Properties</li>
                    <li>Complete activities through our platform or linked sites</li>
                    <li>Cannot disable tracking mechanisms</li>
                    <li>Activities must be verified by BitBack</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Redemption Requirements:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Minimum $15 USD for redemption</li>
                    <li>Valid email and payment information required</li>
                    <li>Must comply with this Agreement</li>
                    <li>Not resident of sanctioned countries</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-green-800 dark:text-green-200 text-sm">
                  <strong>Account Adjustments:</strong> We may adjust rewards for errors, incomplete activities, or if Program Partners fail to pay. Bonuses are capped at $500 USD per user and subject to fraud prevention measures.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Program Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">4</span>
                <AlertTriangle className="h-5 w-5" />
                {t('terms.section4.title', 'Program Restrictions & Prohibited Activities')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                To maintain program integrity, the following activities are strictly prohibited:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-red-600 dark:text-red-400">System Abuse:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Damaging or overloading BitBack Properties</li>
                    <li>Introducing disruptive code or malware</li>
                    <li>Using automated systems, bots, or scripts</li>
                    <li>Reverse engineering or copying source code</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-red-600 dark:text-red-400">Fraudulent Behavior:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Creating multiple accounts</li>
                    <li>Self-referring for bonuses</li>
                    <li>Manipulating tracking systems</li>
                    <li>Posting defamatory or unlawful content</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-red-800 dark:text-red-200 text-sm">
                  <strong>Consequences:</strong> Violation of these restrictions may result in account suspension, reward forfeiture, program termination, and potential legal action.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Account Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">5</span>
                <User className="h-5 w-5" />
                {t('terms.section5.title', 'Account Management & Maintenance')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Maintaining an active account requires regular engagement and updated information.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Account Updates:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Keep information current and accurate</li>
                    <li>Maintain valid email and payment details</li>
                    <li>Immediately report security breaches</li>
                    <li>Use secure passwords and login credentials</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Active Account Status:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Complete qualifying activity within 12 months</li>
                    <li>Sign in or redeem rewards every 90 days</li>
                    <li>30-day notice before deactivation</li>
                    <li>Rewards may expire with inactive accounts</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 6: Third Party Partners */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">6</span>
                <Building className="h-5 w-5" />
                {t('terms.section6.title', 'Program Partners & Third Parties')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                BitBack partners with various retailers and service providers to offer rewards opportunities.
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Program Partners operate independently from BitBack</li>
                <li>BitBack is not responsible for partner policies or service quality</li>
                <li>Partner terms and conditions are separate from this Agreement</li>
                <li>BitBack may use third-party platforms subject to their own terms</li>
                <li>Partners may change or withdraw from the program at any time</li>
                <li>Rewards may be affected by partner policy changes</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 7: Liability & Tax Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">7</span>
                <AlertTriangle className="h-5 w-5" />
                {t('terms.section7.title', 'Liability & Tax Responsibilities')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Users are responsible for tax obligations and understand BitBack's limitations of liability.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Tax Obligations:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Users responsible for all tax liabilities</li>
                    <li>Report rewards as required by law</li>
                    <li>BitBack may deduct for tax obligations</li>
                    <li>Consult tax professionals for guidance</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Limitations:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>No guarantee of service availability</li>
                    <li>Not responsible for partner actions</li>
                    <li>Limited liability for system failures</li>
                    <li>Cryptocurrency price volatility risks</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 8: Agreement Changes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">8</span>
                <FileText className="h-5 w-5" />
                {t('terms.section8.title', 'Agreement Modifications')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                BitBack may modify this Agreement from time to time, with or without notice. Your continued use of the BitBack Properties after such modification shall be deemed your acceptance of any such modification. If you do not agree to any modification, you must immediately cease use of the BitBack Properties and will forfeit all rights to pending Rewards.
              </p>
              <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                <p className="text-purple-800 dark:text-purple-200 text-sm">
                  <strong>Dispute Resolution:</strong> Any disputes will be resolved through binding arbitration, except for matters that may be taken to small-claims court. Class action waivers apply.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                {t('terms.contact.title', 'Contact Information')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> legal@bitback.com</p>
                <p><strong>Address:</strong> BitBack Inc., 123 Tech Street, San Francisco, CA 94105</p>
                <p><strong>Phone:</strong> +1-555-BITBACK</p>
                <p><strong>Support:</strong> support@bitback.com</p>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  This Agreement is effective as of August 27, 2025. By using our services, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}