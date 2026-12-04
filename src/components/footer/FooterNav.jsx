import { useLanguageSwitcher } from "@magic-translate/react";
import navLinks from "../header/NavLinks";
import LinksNavFooter from "./LinksNavFooter";

const FooterNav = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const englishTitles = {
    "خانه": "Home",
    "دوره‌ها": "Courses",
    "بلاگ": "Blog",
    "درباره ما": "About Us",
    "تماس با ما": "Contact Us",
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex items-center justify-center flex-row"
    >
      <ul className="w-full max-w-240 h-18 bg-pink-primary rounded-2xl flex items-center justify-center gap-30">
        {navLinks.map((items) => (
          <LinksNavFooter
            key={items.id}
            title={
              isRtl
                ? items.title
                : englishTitles[items.title] || items.title
            }
            path={items.path}
          />
        ))}
      </ul>
    </div>
  );
};

export default FooterNav;