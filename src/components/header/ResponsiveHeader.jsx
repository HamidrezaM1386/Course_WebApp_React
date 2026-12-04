import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinksMobile } from "./NavLinks";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageProvider";

const ResponsiveHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn } = useAuth();
  const { language, changeLanguage, t } = useLanguage();

  return (
    <>
      <div>
        <div className="w-full h-16 flex justify-between items-center pt-1 shadow-3xl bg-default-light">
          <Link to={"/"}>
            <div className="flex justify-center items-center cursor-pointer px-3">
              <img
                src="src/assets/icon/header/Logo.png"
                alt={t("academyName")}
                className="w-13.5 h-14.25"
              />
            </div>
          </Link>

          <div className="flex items-center gap-3 px-2">
            <button
              onClick={() =>
                changeLanguage(language === "fa" ? "en" : "fa")
              }
              className="px-2 py-1 rounded-full border border-light-gray text-default-black text-xs font-medium"
            >
              {language === "fa" ? "EN" : "FA"}
            </button>

            {isLoggedIn ? (
              <Link to={"/dashboard"}>
                <button className="bg-purple-primary text-default-light text-xs font-medium px-4 py-2.5 rounded-full shadow-lg shadow-purple-primary/40 cursor-pointer">
                  {t("dashboard")}
                </button>
              </Link>
            ) : (
              <Link to={"/login"}>
                <button className="bg-purple-primary text-default-light text-xs font-medium px-4 py-2.5 rounded-full shadow-lg shadow-purple-primary/40 cursor-pointer">
                  {t("loginRegister")}
                </button>
              </Link>
            )}

            <button
              onClick={() => setIsMenuOpen(true)}
              className="text-default-black cursor-pointer"
            >
              <img
                src="src/assets/icon/header/menu.png"
                alt={t("menu")}
                className="w-6 h-10"
              />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-default-black/40 backdrop-blur-xs z-40 transition-opacity duration-300"
          />
        )}

        <div
          className={`fixed bottom-0 inset-x-0 bg-default-light rounded-t-[32px] shadow-2xl z-50 px-5 pb-6 flex flex-col max-h-[85vh] transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="pt-3 pb-2 flex justify-center items-center shrink-0">
            <div
              onClick={() => setIsMenuOpen(false)}
              className="w-12 h-1.5 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition-colors"
            />
          </div>

          <ul className="flex flex-col overflow-y-auto no-scrollbar flex-1 divide-y divide-gray-50/60 my-1">
            {navLinksMobile.map(({ id, key, path, descriptionKey, Icon }) => (
              <li key={id}>
                <NavLink
                  to={path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 py-3.5 transition-colors ${
                      isActive
                        ? "text-purple-primary font-bold"
                        : "text-default-black hover:text-purple-primary"
                    }`
                  }
                >
                  <img src={Icon} alt="" className="w-6 h-6 shrink-0" />

                  <div className="flex flex-col">
                    <span className="text-sm">{t(key)}</span>
                    {descriptionKey && (
                      <span className="text-[11px] text-gray-400 font-normal mt-0.5">
                        {t(descriptionKey)}
                      </span>
                    )}
                  </div>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-4 mt-2 border-t border-gray-100 shrink-0">
            <div className="flex items-center gap-2">
              <img
                src="src/assets/icon/header/Logo.png"
                alt={t("academyName")}
                className="w-8 h-8 object-contain"
              />

              <span className="font-bold text-purple-primary text-sm whitespace-nowrap">
                {t("academyName")}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <img
                  src="src/assets/icon/header/instagram.png"
                  alt="instagram"
                  className="w-5 h-5 hover:opacity-80 transition-opacity"
                />
              </a>

              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <img
                  src="src/assets/icon/header/telegram.png"
                  alt="telegram"
                  className="w-5 h-5 hover:opacity-80 transition-opacity"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResponsiveHeader;