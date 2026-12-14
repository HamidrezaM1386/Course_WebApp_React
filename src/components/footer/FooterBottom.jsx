import { useLanguageSwitcher } from "@magic-translate/react";

const FooterBottom = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex items-center justify-center gap-2 flex-row"
    >
      <div className="flex items-center justify-center gap-50">

        {/* Social Media */}
        <div className="flex items-start flex-col gap-3">
          <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
            {isRtl ? "لینک شبکه های اجتماعی" : "Social Media Links"}{" "}
            <span className="text-purple-primary">
              {isRtl ? "بحر" : "Bahr"}
            </span>
          </p>

          <div className="w-44 flex items-start flex-row gap-5">
            <img src="src/assets/icon/footer/youtube.svg" alt="" className="h-7 cursor-pointer" />
            <img src="src/assets/icon/footer/twitter.svg" alt="" className="h-7 cursor-pointer" />
            <img src="src/assets/icon/footer/telegram.svg" alt="" className="h-7 cursor-pointer" />
            <img src="src/assets/icon/footer/instagram.svg" alt="" className="h-7 cursor-pointer" />
          </div>
        </div>

        {/* Company Address */}
        <div className="flex items-start flex-col gap-3">
          <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
            {isRtl ? "آدرس" : "Company"}{" "}
            <span className="text-purple-primary">
              {isRtl ? "شرکت" : "Address"}
            </span>
          </p>

          <p className="text-default-black lg:text-[16px] md:text-sm sm:text-sm font-bold flex items-center flex-row gap-1">
            <img
              src="src/assets/icon/footer/Location.svg"
              alt=""
              className="w-5 h-5"
            />
            {isRtl
              ? "مازندران، ساری، بهترین مکان برای ..."
              : "Mazandaran, Sari, the best place for ..."}
          </p>
        </div>

        {/* Contact Us */}
        <div className="flex items-start flex-col gap-3 pt-7">
          <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
            {isRtl ? "ارتباط با" : "Contact"}{" "}
            <span className="text-purple-primary">
              {isRtl ? "ما" : "Us"}
            </span>
          </p>

          <p className="text-default-black lg:text-[16px] md:text-sm sm:text-sm font-bold flex items-center flex-row gap-1">
            <img src="src/assets/icon/footer/Call.svg" alt="" className="w-5 h-5" />
            <span dir="ltr">09115565987</span>
          </p>

          <p className="text-default-black lg:text-[16px] md:text-sm sm:text-sm font-bold flex items-center flex-row gap-1">
            <img src="src/assets/icon/footer/Message.svg" alt="" className="w-5 h-5" />
            <span dir="ltr">example@gmail.com</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default FooterBottom;