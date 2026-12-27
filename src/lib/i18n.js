import { useEffect, useState } from 'react';
import { caseContentTranslations } from './translations/caseContent.js';
import { interfaceTranslations } from './translations/interface.js';
import { projectUpdateTranslations } from './translations/projectUpdates.js';
import { sharedInterfaceTranslations } from './translations/sharedInterface.js';

const dictionary = {
  en: {
    ...interfaceTranslations,
    ...caseContentTranslations,
    ...sharedInterfaceTranslations,
    ...projectUpdateTranslations,
  },
};

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('dedektiv-language') === 'en' ? 'en' : 'ru';
    } catch {
      return 'ru';
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('dedektiv-language', language);
    } catch {
      /* Storage may be unavailable. */
    }
  }, [language]);
  const t = (text) => {
    if (language !== 'en' || typeof text !== 'string') return text;
    const measurement = text.match(/^(\d+(?:[.,]\d+)?)\s*(см|кг)$/i);
    if (measurement)
      return `${measurement[1]} ${measurement[2].toLowerCase() === 'см' ? 'cm' : 'kg'}`;
    if (dictionary.en[text]) return dictionary.en[text];
    for (const [source, translated] of Object.entries(dictionary.en)) {
      if (source.endsWith(' ') && text.startsWith(source))
        return `${translated}${text.slice(source.length)}`;
    }
    return text;
  };
  return { language, setLanguage, t };
}
