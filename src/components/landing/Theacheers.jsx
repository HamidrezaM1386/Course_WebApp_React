import { useLanguageSwitcher } from "@magic-translate/react";
import TeacherCart from "./TeacherCart";

const Theacheers = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <>
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="w-full flex justify-center items-center flex-col bg-default-light"
      >
        <div className="w-120 h-20 flex items-center justify-center text-default-black relative mt-5">
          <h1 className="  font-[KalamehNumberBold] text-[36px] font-bold text-default-black">
            {isRtl ? "استاد های برتر هفته" : "Top Teachers of the Week"}
          </h1>

          <img
            src="src/assets/icon/landing/Group 237890.svg"
            alt=""
            className={`absolute top-0 w-8 ${
              isRtl ? "left-0" : "-right-11 rotate-90"
            }`}
          />
          <img
            src="src/assets/icon/landing/Vector (3).svg"
            alt=""
            className={`absolute top-0 w-5 ${
              isRtl ? "right-0" : "left-0 "
            }`}
          />
          <img
            src="src/assets/icon/landing/Vector (1).svg"
            alt=""
           className={`absolute top-0 w-8 ${
  isRtl ? "left-0" : "-right-11 rotate-380 scale-x-[-1]"
} translate-y-15`}
          />

          <div className="w-25 h-1 bg-purple-primary absolute bottom-0 rounded-2xl" />
        </div>

        <TeacherCart />

        <div className="flex justify-center mb-5">
          <button
            type="button"
            className="hidden lg:block px-8 py-2.5 bg-purple-primary text-white font-bold rounded-2xl shadow-3xl transition-all active:scale-95 text-sm cursor-pointer"
          >
            {isRtl ? "مشاهده بیشتر" : "View More"}
          </button>
        </div>
      </div>
    </>
  );
};

export default Theacheers;
