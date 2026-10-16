import React from "react";
import FooterCart from "./FooterCart";
import MobileFooter from "./responsive/MobileFooter";

const Footer = () => {
  return (
    <main className="w-full flex flex-col items-center">
      <footer className="w-full max-w-[1590px] mx-auto px-10 outline">
        <div className="relative z-5">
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
          <div className="md:hidden ">
            <MobileFooter/>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Footer;
