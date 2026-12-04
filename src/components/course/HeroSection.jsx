import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useLanguageSwitcher } from "@magic-translate/react";

const HeroSection = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full min-h-[460px] md:min-h-[580px] flex items-center justify-center flex-col px-4"
    >
      <div className="hidden w-full h-10 lg:flex items-center justify-center flex-row text-sm">
        <img
          src="src/assets/icon/courses/home_alt_fill.svg"
          alt=""
          className="w-5 md:w-6 ml-2"
        />

        <Link
          to="/"
          className="text-md-gray mt-1 md:mt-2 flex items-center flex-row"
        >
          {isRtl ? "خانه" : "Home"}
          <ChevronLeft
            size={18}
            className={`-mt-0.5 cursor-default ${
              !isRtl ? "rotate-180" : ""
            }`}
          />
        </Link>

        <Link
          to="/courses"
          className="font-bold text-purple-color mt-1 md:mt-2 flex items-center flex-row mr-1"
        >
          {isRtl ? "دوره‌ها" : "Courses"}
        </Link>
      </div>

      <div className="w-full max-w-[1580px] flex items-center justify-center flex-col">
        <div className="flex justify-center items-center flex-col relative mt-8 md:mt-[63px] px-6">
          <h1 className="text-default-black text-[26px] sm:text-[32px] md:text-[45px] font-[KalamehNumberBold] text-center leading-tight">
            {isRtl ? "شروع ماجراجویی جدید" : "Start a New Adventure"}
          </h1>

          <div className="max-w-[280px] sm:max-w-sm md:w-70 flex items-center justify-center mt-3 md:mt-[24px]">
            <p className="text-md-gray text-xs sm:text-sm md:text-[16px] text-center leading-5 md:leading-6">
              {isRtl
                ? "یک شروع قوی برای یادگیری یک مسئله جدید میتونه تو پیشرفت کمکت کنه"
                : "A strong start to learning something new can help you make progress."}
            </p>
          </div>

          <img
            src="src/assets/icon/courses/Group (1).svg"
            alt=""
            className={`w-7 md:w-10 absolute ${
              isRtl
                ? "-left-2 sm:-left-6 md:-left-15"
                : "-right-2 sm:-right-6 md:-right-15"
            } sm:top-2 md:top-0 animate-[wiggle_3s_ease-in-out_infinite] select-none pointer-events-none`}
          />

          <img
            src="src/assets/icon/courses/Star 1 (1).svg"
            alt=""
            className={`w-5 md:w-7 absolute ${
              isRtl
                ? "-right-2 sm:-right-8 md:-right-20"
                : "-left-2 sm:-left-8 md:-left-20"
            } top-0 sm:top-4 md:top-22 animate-[spin_7s_linear_infinite] select-none pointer-events-none`}
          />

          <img
            src="src/assets/icon/courses/Star 2.svg"
            alt=""
            className={`w-5 md:w-6 absolute ${
              isRtl
                ? "-left-2 sm:-left-6 md:-left-12"
                : "-right-2 sm:-right-6 md:-right-12"
            } -bottom-6 sm:-bottom-8 md:-bottom-5 animate-[spin_6s_linear_infinite] select-none pointer-events-none`}
          />
        </div>

        <div className="flex items-center justify-center gap-2 md:gap-3 flex-col mt-10 md:mt-[84px]">
          <p className="text-purple-color font-bold text-sm md:text-base">
            {isRtl ? "لیست دوره‌ها" : "Course List"}
          </p>

          <img
            src="src/assets/icon/courses/Frame 23.svg"
            alt=""
            className="w-4 md:w-auto animate-[bounce_1.5s_ease-in-out_infinite]"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;