import React from 'react';
import { useTranslation } from 'react-i18next';

const App = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
  };

  return (
    <div className="text-center p-4">
      <h1>{t('welcome')}</h1>
      <p>{t('goodbye')}</p>

      <div className="mt-4">
        <select onChange={changeLanguage} className="p-2 rounded border">
          <option value="uz">O'zbekcha</option>
          <option value="en">English</option>
          <option value="ru">Русский</option>
        </select>
      </div>
    </div>
  );
};

export default App;
