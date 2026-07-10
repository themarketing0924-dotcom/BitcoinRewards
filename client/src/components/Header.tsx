import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import bitbackIcon from '@assets/bitback-icon-square.png';

// 언어코드 정규화
const norm = (raw?: string) => {
  const v = (raw || '').toLowerCase();
  if (v.startsWith('ko')) return 'ko';
  if (v.startsWith('ja')) return 'ja';
  if (v.startsWith('zh')) return 'zh';
  if (v.startsWith('es')) return 'es';
  if (v.startsWith('fr')) return 'fr';
  if (v.startsWith('de')) return 'de';
  if (v.startsWith('pt')) return 'pt';
  if (v.startsWith('ru')) return 'ru';
  if (v.startsWith('ar')) return 'ar';
  if (v.startsWith('it')) return 'it';
  if (v.startsWith('nl')) return 'nl';
  if (v.startsWith('en')) return 'en';
  return 'ko';
};

// 현재 언어를 보존한 로그인/가입 URL 생성
const buildLoginUrl = (tab: 'signin' | 'signup') => {
  const url = new URL(window.location.href);
  const fromQS = url.searchParams.get('lang') || '';
  const fromLS = localStorage.getItem('lang') || '';
  const guess = navigator.language || '';
  const lang = norm(fromQS || fromLS || guess || 'ko');
  return `/login?tab=${tab}&lang=${lang}`;
};

export function Header() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loginUrl = buildLoginUrl('signin');
  const signupUrl = buildLoginUrl('signup');

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <img src={bitbackIcon} alt="BitBack" className="h-8 w-8 rounded-lg" />
            BitBack
          </a>

          <nav className="hidden md:flex space-x-8">
            <a href="/earn" className="text-muted-foreground hover:text-foreground">{t('nav.earn','적립')}</a>
            <a href="/stores" className="text-muted-foreground hover:text-foreground">{t('nav.stores','스토어')}</a>
            <a href="/arcade" className="text-muted-foreground hover:text-foreground">{t('nav.arcade','게임')}</a>
            <a href="/blog" className="text-muted-foreground hover:text-foreground">{t('nav.blog','블로그')}</a>
            <a href="/help" className="text-muted-foreground hover:text-foreground">{t('nav.help','도움말')}</a>
            {isAuthenticated && (
              <>
                <a href="/wallet/balance" className="text-muted-foreground hover:text-foreground">{t('nav.wallet','지갑')}</a>
                <a href="/profile/settings" className="text-muted-foreground hover:text-foreground">{t('nav.profile','프로필')}</a>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-4">
              <ThemeToggle />
              <LanguageSelector />
            </div>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center space-x-3">
                <img
                  src={(user as any)?.profileImageUrl || '/api/placeholder/32/32'}
                  alt="user"
                  className="w-8 h-8 rounded-full object-cover hidden sm:block"
                />
                <Button variant="ghost" onClick={() => (window.location.href = '/api/logout')} className="text-sm">
                  {t('auth.logout')}
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <a href={loginUrl} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground">
                  {t('auth.login','로그인')}
                </a>
                <a href={signupUrl} className="text-sm px-3 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90">
                  {t('auth.signup','가입하기')}
                </a>
              </div>
            )}

            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setMobileMenuOpen(v=>!v)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-2">
              <a href="/earn" className="px-2 py-2 text-muted-foreground hover:text-foreground block">{t('nav.earn','적립')}</a>
              <a href="/blog" className="px-2 py-2 text-muted-foreground hover:text-foreground block">{t('nav.blog','블로그')}</a>
              <a href="/help" className="px-2 py-2 text-muted-foreground hover:text-foreground block">{t('nav.help','도움말')}</a>

              <div className="flex items-center justify-between px-2 py-2 border-t border-border mt-2 pt-4">
                <span className="text-sm text-muted-foreground">{t('settings.theme','테마')}</span>
                <ThemeToggle />
              </div>
              <div className="flex items-center justify-between px-2 py-2">
                <span className="text-sm text-muted-foreground">{t('settings.language','언어')}</span>
                <LanguageSelector />
              </div>

              {isAuthenticated ? (
                <div className="flex items-center justify-between px-2 py-3 mt-2 border-t border-border">
                  <div className="flex items-center gap-3">
                    <img
                      src={(user as any)?.profileImageUrl || '/api/placeholder/32/32'}
                      alt="user"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-sm text-foreground font-medium">
                      {(user as any)?.firstName || (user as any)?.email || t('auth.myAccount', '내 계정')}
                    </span>
                  </div>
                  <button
                    onClick={() => (window.location.href = '/api/logout')}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {t('auth.logout','로그아웃')}
                  </button>
                </div>
              ) : (
                <div className="flex gap-3 pt-3 mt-1 border-t border-border">
                  <a href={loginUrl} className="flex-1 text-center h-11 flex items-center justify-center rounded-full border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                    {t('auth.login','로그인')}
                  </a>
                  <a href={signupUrl} className="flex-1 text-center h-11 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                    {t('auth.signup','가입하기')}
                  </a>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
