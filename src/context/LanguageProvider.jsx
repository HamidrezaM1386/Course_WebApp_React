import { createContext, useContext, useState, useEffect } from "react";

import fa from "../locales/fa/translation.json";
import en from "../locales/en/translation.json";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "fa"
  );

  useEffect(() => {
    localStorage.setItem("language", language);

    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  }, [language]);

  const changeLanguage = (lang) => {
    if (lang === "fa" || lang === "en") {
      setLanguage(lang);
    }
  };

  const translations = language === "fa" ? fa : en;

  const t = (key) => translations[key] || key;

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);