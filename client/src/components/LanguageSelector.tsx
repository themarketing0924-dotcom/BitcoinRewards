import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { languages, rtlLanguages } from '@/lib/i18n';

export function LanguageSelector() {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(
    languages.find(lang => lang.code === i18n.language) || languages[0]
  );
  
  // Debug: 현재 언어 정보 출력
  console.log('Current language:', currentLang);

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    const newLang = languages.find(lang => lang.code === langCode);
    if (newLang) {
      setCurrentLang(newLang);
    }

    // Update document direction for RTL languages
    document.documentElement.dir = rtlLanguages.includes(langCode) ? 'rtl' : 'ltr';
    
    // Store preference in localStorage
    localStorage.setItem('preferred-language', langCode);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center space-x-2 px-3 py-2">
          <span className="text-lg mr-1">{currentLang.flag}</span>
          <span className="text-sm hidden sm:inline">{currentLang.name}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <span className="text-lg">{language.flag}</span>
            <span>{language.name}</span>
            {currentLang.code === language.code && (
              <span className="ml-auto text-primary">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
