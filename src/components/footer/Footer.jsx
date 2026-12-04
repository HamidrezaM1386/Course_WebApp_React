import React from "react";
import { useLanguageSwitcher } from "@magic-translate/react";
import FooterCart from "./FooterCart";
import MobileFooter from "./responsive/MobileFooter";

const Footer = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex flex-col items-center"
    >
      <footer className="w-full max-w-[1590px] mx-auto px-10">
        <div className="relative z-5 pb-5">
          <div
            className="
              absolute left-1/2 -translate-x-1/2
              bottom-0
              w-382 h-8 md:h-20
              bg-pink-primary
              -z-10
            "
          />

          <div className="hidden md:block">
            <FooterCart />
          </div>

          <div className="md:hidden">
            <MobileFooter />
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Footer;
