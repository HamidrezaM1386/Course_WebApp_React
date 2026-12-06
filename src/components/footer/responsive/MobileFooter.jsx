import { useLanguageSwitcher } from "@magic-translate/react";

const MobileFooter = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`w-full bg-default-light shadow-3xl rounded-2xl flex items-start flex-col justify-center gap-3 py-5 ${
        isRtl ? "pr-10" : "pl-10"
      }`}
    >
      <div className="flex items-center justify-center flex-row gap-4">
        <img
          src="src/assets/icon/header/Logo.png"
          alt=""
          className="w-11.5 h-12"
        />

        <p className="font-bold text-purple-primary text-xl">
          {isRtl ? "آکادمی کد نویسی بحر" : "Bahr Coding Academy"}
        </p>
      </div>

      <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
        {isRtl ? "ارتباط با" : "Contact"}{" "}
        <span className="text-purple-primary">
          {isRtl ? "ما" : "Us"}
        </span>
      </p>

      <p className="text-default-black text-[12px] font-bold flex items-center flex-row gap-1">
        <img
          src="src/assets/icon/footer/Call.svg"
          alt=""
          className="w-4 h-4"
        />
        <span dir="ltr">09115565987</span>
      </p>

      <p className="text-default-black text-[11px] font-bold flex items-center flex-row gap-1">
        <img
          src="src/assets/icon/footer/Message.svg"
          alt=""
          className="w-3 h-3"
        />
        <span dir="ltr">example@gmail.com</span>
      </p>

      <div className="flex items-start flex-col gap-3">
        <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
          {isRtl ? "لینک شبکه های اجتماعی" : "Social Media Links"}{" "}
          <span className="text-purple-primary">
            {isRtl ? "بحر" : "Bahr"}
          </span>
        </p>

        <div className="w-44 flex items-start flex-row gap-5">
          <img
            src="src/assets/icon/footer/youtube.svg"
            alt=""
            className="h-5 cursor-pointer"
          />
          <img
            src="src/assets/icon/footer/twitter.svg"
            alt=""
            className="h-5 cursor-pointer"
          />
          <img
            src="src/assets/icon/footer/telegram.svg"
            alt=""
            className="h-5 cursor-pointer"
          />
          <img
            src="src/assets/icon/footer/instagram.svg"
            alt=""
            className="h-5 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default MobileFooter;