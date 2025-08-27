import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Calendar, Lock, Eye, Database, UserCheck, CreditCard, Globe, Settings } from "lucide-react";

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
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('common.back', '뒤로가기')}
            </Button>
          </div>
          <div className="text-center">
            <Shield className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('privacy.title', 'Privacy Policy')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('privacy.subtitle', 'How BitBack collects, uses, shares, and protects your information')}
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{t('privacy.lastUpdated', 'Last Updated')}: August 27, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                <span>{t('privacy.gdprCompliant', 'Privacy Compliant')}</span>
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
              This privacy policy ("Privacy Policy") describes how BitBack Inc. ("BitBack," "we," "us," or "our") collects, uses, shares, and protects information in connection with our websites, mobile websites, mobile applications, browser applications, and any related services that refer or link to this Privacy Policy ("Services").
            </p>
            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
              <p className="text-amber-800 dark:text-amber-200 text-sm">
                <strong>Important:</strong> By accessing or using our Services, you agree to this Privacy Policy and the Terms and Conditions. If you do not agree with our policies and practices, you can choose not to use our Services.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          {/* Section 1: Collection of Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">1</span>
                <Database className="h-5 w-5" />
                {t('privacy.section1.title', 'Collection of Information')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We collect, process and use information about you in various ways depending on your actions and how you use our Services.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Personal Information We Collect:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>First and last name, email address</li>
                    <li>Phone number, birthdate (for personalization)</li>
                    <li>Cryptocurrency account identifier or address</li>
                    <li>Payment and bank account information</li>
                    <li>Transaction data and purchase history</li>
                    <li>Device identifiers and IP addresses</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">How We Collect Information:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>When you register or sign in</li>
                    <li>Through our website and mobile apps</li>
                    <li>Via browser extension usage</li>
                    <li>From third-party accounts and partners</li>
                    <li>Through cookies and tracking technologies</li>
                    <li>From Program Partners you interact with</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-blue-800 dark:text-blue-200 text-sm">
                  <strong>Card-Linked Offers:</strong> When you connect payment cards, we collect transaction data including account types, transaction categories, and merchant information to calculate your rewards.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Use of Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">2</span>
                <Eye className="h-5 w-5" />
                {t('privacy.section2.title', 'Use of Information We Collect')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We use your personal information and technical information for the following purposes:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Service Provision:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Process account registration and enrollment</li>
                    <li>Manage your account and preferences</li>
                    <li>Facilitate interactions with Program Partners</li>
                    <li>Deliver rewards and identify opportunities</li>
                    <li>Send technical notices and security alerts</li>
                    <li>Assess risk and prevent fraud</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Personalization & Marketing:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Create preference profiles for personalization</li>
                    <li>Display relevant offers and recommendations</li>
                    <li>Send newsletters and promotional content</li>
                    <li>Provide targeted advertising</li>
                    <li>Administer contests and promotions</li>
                    <li>Manage referral programs</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-green-800 dark:text-green-200 text-sm">
                  <strong>Service Improvement:</strong> We analyze usage patterns, track performance indicators, and conduct research to enhance our services and develop new features.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Disclosure of Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">3</span>
                <UserCheck className="h-5 w-5" />
                {t('privacy.section3.title', 'Disclosure of Information')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We may share the information we collect, including your personal information, under the following circumstances:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Service Providers</h4>
                  <p className="text-muted-foreground text-sm">
                    We share information with service providers who perform business operations on our behalf, including support services, authentication, fraud prevention, transaction processing, and analytics.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Program Partners</h4>
                  <p className="text-muted-foreground text-sm">
                    When you participate in our Program, we share necessary information with Program Partners to connect your activities with rewards and enable offer completion tracking.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Legal Requirements</h4>
                  <p className="text-muted-foreground text-sm">
                    We may disclose information in response to legal process, governmental investigations, to protect rights and safety, or to enforce our terms and policies.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Business Transfers</h4>
                  <p className="text-muted-foreground text-sm">
                    Information may be shared in connection with mergers, acquisitions, or other business transfers involving our assets or operations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Cookies and Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">4</span>
                <Globe className="h-5 w-5" />
                {t('privacy.section4.title', 'Advertising, Analytics & Tracking Technologies')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We use various technologies to collect information about your use of our Services and to provide personalized experiences.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Google Analytics:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Track traffic and usage statistics</li>
                    <li>Analyze visitor behavior and demographics</li>
                    <li>Improve advertising effectiveness</li>
                    <li>Enable remarketing and targeted ads</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Cookies & Tracking:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Essential cookies for functionality</li>
                    <li>Analytics cookies for usage patterns</li>
                    <li>Advertising cookies for personalization</li>
                    <li>Cross-device linking capabilities</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                <p className="text-purple-800 dark:text-purple-200 text-sm">
                  <strong>Opt-Out Options:</strong> You can control cookie preferences through your browser settings or opt-out of Google Analytics using their available tools. Note that disabling cookies may limit certain features.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Information Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">5</span>
                <Shield className="h-5 w-5" />
                {t('privacy.section5.title', 'How We Protect Your Personal Information')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We take reasonable measures to protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration, and destruction.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Security Measures:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Secure encrypted connections (TLS protocol)</li>
                    <li>Strong encryption for sensitive data</li>
                    <li>Regular security audits and monitoring</li>
                    <li>Access controls and authentication</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Data Retention:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Retain data until account closure</li>
                    <li>Anonymize and aggregate after deletion</li>
                    <li>Backup retention for legal compliance</li>
                    <li>Not used for credit reporting purposes</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-red-800 dark:text-red-200 text-sm">
                  <strong>Important Notice:</strong> While we use reasonable security measures, transmission via the Internet is not completely secure. We cannot guarantee absolute security of your information.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 6: Your Choices */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">6</span>
                <Settings className="h-5 w-5" />
                {t('privacy.section6.title', 'Your Choices')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                You have various choices regarding your personal information and how we communicate with you.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Accessing & Correcting Information</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    You can update your account information through Settings. You may permanently delete your account by contacting privacy@bitback.com.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Account deletion within 90 days of request</li>
                    <li>Transaction data retained for financial auditing</li>
                    <li>Request deletion from third parties we've shared with</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Communication Preferences</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li><strong>Email:</strong> Opt out of promotional emails anytime</li>
                    <li><strong>Mobile:</strong> Configure push notifications in device settings</li>
                    <li><strong>SMS:</strong> Reply STOP to opt out or remove number from account</li>
                    <li><strong>Apps:</strong> Uninstall mobile app or browser extension to stop data collection</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                <p className="text-indigo-800 dark:text-indigo-200 text-sm">
                  <strong>California Residents:</strong> You may request information about our disclosure of personal information to third parties for direct marketing purposes by emailing privacy@bitback.com.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 7: Third Parties & Social Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">7</span>
                <Globe className="h-5 w-5" />
                {t('privacy.section7.title', 'Third-Party Services & Social Features')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our Services may contain links to third-party websites and integrate with social media platforms.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Third-Party Websites:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Links to partner and retailer websites</li>
                    <li>Separate terms and privacy policies apply</li>
                    <li>We don't control third-party practices</li>
                    <li>Review their policies before visiting</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Social Features:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm ml-4">
                    <li>Interactions with social networks</li>
                    <li>Posts referencing our services may be published</li>
                    <li>Subject to third-party privacy policies</li>
                    <li>Information remains with those platforms</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 8: Changes & Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">8</span>
                <Calendar className="h-5 w-5" />
                {t('privacy.section8.title', 'Changes to This Privacy Policy')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to change this privacy policy from time to time consistent with applicable privacy laws and principles. We will notify you of changes by revising the date at the top of this Privacy Policy, and in some cases, we may provide additional notice.
              </p>
              
              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-950/20 border border-gray-200 dark:border-gray-800 rounded-lg">
                <h4 className="font-semibold mb-2">Children's Privacy</h4>
                <p className="text-gray-800 dark:text-gray-200 text-sm">
                  Our Services are not intended for users under 18. We do not knowingly collect personal information from children under 18. If you believe we have information from a child under 18, please contact us at privacy@bitback.com.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {t('privacy.contact.title', 'Contact Us')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                If you have questions regarding this Privacy Policy, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> privacy@bitback.com</p>
                <p><strong>Address:</strong> BitBack Inc., 123 Tech Street, San Francisco, CA 94105</p>
                <p><strong>Phone:</strong> +1-555-PRIVACY</p>
                <p><strong>Support:</strong> support@bitback.com</p>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  This Privacy Policy is effective as of August 27, 2025. Your continued use of our Services after any changes indicates your acceptance of the new terms.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}