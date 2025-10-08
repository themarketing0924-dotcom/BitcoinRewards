import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { FaTwitter, FaDiscord, FaInstagram, FaYoutube, FaTiktok, FaApple, FaGooglePlay } from 'react-icons/fa';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-primary mb-4">BitBack</div>
            <p className="text-muted-foreground text-sm mb-4">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FaDiscord />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FaInstagram />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FaYoutube />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FaTiktok />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.company')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/stores" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('nav.stores')}
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('footer.blog')}
                </a>
              </li>
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('footer.help')}
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('footer.contact')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.legal')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('footer.cookies')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.downloadApp')}</h3>
            <div className="space-y-2">
              <a href="#" className="flex items-center p-2 bg-background rounded-lg hover:bg-muted transition-colors">
                <FaApple className="text-xl mr-3" />
                <div>
                  <div className="text-xs text-muted-foreground">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </a>
              <a href="#" className="flex items-center p-2 bg-background rounded-lg hover:bg-muted transition-colors">
                <FaGooglePlay className="text-xl mr-3" />
                <div>
                  <div className="text-xs text-muted-foreground">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 BitBack. {t('footer.allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
}
