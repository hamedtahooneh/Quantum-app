import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'fa', name: 'فارسی' }, // Farsi
    { code: 'ar', name: 'العربية' }, // Arabic
  ];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div style={{ margin: '10px 0', padding: '0 10px' }}> {/* Added some padding for alignment */}
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          disabled={i18n.resolvedLanguage === lang.code}
          style={{
             marginRight: '5px',
             fontWeight: i18n.resolvedLanguage === lang.code ? 'bold' : 'normal',
             cursor: i18n.resolvedLanguage === lang.code ? 'default' : 'pointer'
         }}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
