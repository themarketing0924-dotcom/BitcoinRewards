import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';

export function Header() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/">
              <div className="text-2xl font-bold text-primary cursor-pointer">
                lolli
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/earn">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                {t('nav.earn', 'Earn')}
              </span>
            </Link>
            <Link href="/blog">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                {t('nav.blog', 'Blog')}
              </span>
            </Link>
            <Link href="/help">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                {t('nav.help', 'Help')}
              </span>
            </Link>
            {isAuthenticated && (
              <>
                <Link href="/wallet/balance">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {t('nav.wallet', 'Wallet')}
                  </span>
                </Link>
                <Link href="/profile/settings">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {t('nav.profile', 'Profile')}
                  </span>
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <LanguageSelector />
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="hidden sm:flex items-center space-x-2">
                  <img
                    src={(user as any)?.profileImageUrl || '/api/placeholder/32/32'}
                    alt={(user as any)?.firstName || 'User'}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium">
                    {(user as any)?.firstName || t('common.user')}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => window.location.href = '/api/logout'}
                  className="text-sm"
                >
                  {t('auth.logout')}
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  onClick={() => window.location.href = '/api/login'}
                  className="text-sm"
                >
                  {t('auth.login')}
                </Button>
                <Button
                  onClick={() => window.location.href = '/api/login'}
                  className="text-sm"
                >
                  {t('auth.signup')}
                </Button>
              </div>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-2">
              <Link href="/earn">
                <span className="px-2 py-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer block">
                  {t('nav.earn', 'Earn')}
                </span>
              </Link>
              <Link href="/blog">
                <span className="px-2 py-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer block">
                  {t('nav.blog', 'Blog')}
                </span>
              </Link>
              <Link href="/help">
                <span className="px-2 py-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer block">
                  {t('nav.help', 'Help')}
                </span>
              </Link>
              {isAuthenticated && (
                <>
                  <Link href="/wallet/balance">
                    <span className="px-2 py-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer block">
                      {t('nav.wallet', 'Wallet')}
                    </span>
                  </Link>
                  <Link href="/profile/settings">
                    <span className="px-2 py-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer block">
                      {t('nav.profile', 'Profile')}
                    </span>
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
