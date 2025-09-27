import { useState } from 'react';
import { Globe } from 'lucide-react';
import { 
  Select, SelectContent, SelectItem, 
  SelectTrigger, SelectValue 
} from '@/components/ui/select';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
];

const LanguageSelector = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const currentLanguage = languages.find(lang => lang.code === selectedLanguage);

  const handleChange = (langCode:string) => {
    setSelectedLanguage(langCode);
    // TODO: Implement i18n language switching
    console.log('Language changed to:', langCode);
  };

  return (
    <Select value={selectedLanguage} onValueChange={handleChange}>
      <SelectTrigger className="w-[140px]">
        <div className="flex items-center space-x-2">
          <Globe className="w-4 h-4" />
          <span>{currentLanguage?.flag}</span>
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent>
        {languages.map((language) => (
          <SelectItem key={language.code} value={language.code}>
            <div className="flex items-center space-x-2">
              <span>{language.flag}</span>
              <span>{language.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default LanguageSelector;
