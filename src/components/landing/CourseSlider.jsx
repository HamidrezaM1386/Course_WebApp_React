import { Link } from "react-router-dom";
import { T, useLanguageSwitcher } from "@magic-translate/react";
import CourseSliderCart from "./CourseSliderCart";

const CourseSlider = () => {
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
            <T>دوره های برتر هفته</T>
          </h1>

          <img
            src="src/assets/icon/landing/Misc_06.svg"
            alt=""
            className={`absolute top-0 w-10 ${
              isRtl ? "left-0" : "right-0 rotate-10"
            }`}
          />

          <img
            src="src/assets/icon/landing/Vector.svg"
            alt=""
            className={`absolute top-0 w-7 ${
              isRtl ? "right-0" : "left-0 scale-x-[-1]"
            }`}
          />

          <img
            src="src/assets/icon/landing/Vector (1).svg"
            alt=""
            className={`absolute top-[68px] w-7 ${
              isRtl ? "left-0" : "right-0 scale-x-[-1]"
            }`}
          />

          <div className="w-25 h-1 bg-purple-primary absolute bottom-0 rounded-2xl" />
        </div>

        <CourseSliderCart />

        <div className="flex justify-center mb-5">
          <Link to={"/courses"}>
            <button
              type="button"
              className="px-8 py-2.5 bg-purple-primary text-default-light font-bold rounded-2xl shadow-3xl transition-all active:scale-95 text-sm cursor-pointer"
            >
              <T>مشاهده بیشتر</T>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default CourseSlider;
