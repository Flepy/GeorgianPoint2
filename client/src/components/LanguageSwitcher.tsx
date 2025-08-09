import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "az", name: "Azərbaycan", flag: "🇦🇿" },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find((lang) => lang.code === i18n.language);

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gold/30 hover:border-gold transition-colors"
        data-testid="button-language-switcher"
      >
        <span className="text-gold text-sm font-medium">
          {currentLanguage?.code.toUpperCase()}
        </span>
        <ChevronDown className="h-3 w-3 text-gold" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-36 bg-charcoal rounded-lg shadow-xl border border-gold/20 z-50"
          >
            {languages.map((language) => (
              <motion.button
                key={language.code}
                whileHover={{ backgroundColor: "rgba(139, 21, 56, 0.2)" }}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full text-left px-4 py-2 text-sm transition-colors rounded-lg first:rounded-t-lg last:rounded-b-lg ${
                  i18n.language === language.code
                    ? "text-gold bg-burgundy/20"
                    : "text-cream hover:bg-burgundy/20"
                }`}
                data-testid={`language-option-${language.code}`}
              >
                <span className="mr-2">{language.flag}</span>
                {language.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
