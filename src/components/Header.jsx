import React from 'react'
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';

const Header = () => {
    const {t} = useTranslation()
  return (
    <div>

<nav>
    <ul>
        <li>{t("nav.home")}</li>
        <li>{t("nav.about")}</li>
        <li>{t("nav.portfolio")}</li>
        <select onChange={(e) => i18n.changeLanguage(e.target.value)} value={i18n.language}>
  <option value="en">{t('lang.en')}</option>
  <option value="ru">{t('lang.ru')}</option>
  <option value="uz">{t('lang.uz')}</option>
</select>

    </ul>
</nav>

    </div>
  )
}

export default Header
