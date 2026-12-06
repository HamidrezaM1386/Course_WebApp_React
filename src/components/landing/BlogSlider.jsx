import { T, useLanguageSwitcher } from "@magic-translate/react";
import BlogSliderCart from "./BlogSliderCart";
import { Link } from "react-router-dom";

const BlogSlider = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex justify-center items-center flex-col bg-default-light"
    >
      <div className="w-90 h-20 flex items-center justify-center text-default-black relative mt-5">
        <h1 className=" font-[KalamehNumberBold] text-[36px] font-bold text-default-black whitespace-nowrap">
          <T>بلاگ های برتر هفته</T>
        </h1>

        <img
          src="src/assets/icon/landing/Group.svg"
          alt=""
          className={`absolute top-0 w-8 ${
          isRtl ? "left-0" : "-right-8 scale-x-[-1]"
          }`}
        />

        <img
          src="src/assets/icon/landing/Star 1.svg"
          alt=""
        className={`absolute top-0 w-5 ${
  isRtl ? "right-0" : "-left-4 -top-2 scale-x-[-1]"
}`}
        />

        <img
          src="src/assets/icon/landing/Vector (1).svg"
          alt=""
          className={`absolute top-[68px] w-7 ${
            isRtl ? "left-0" : "-right-8 scale-x-[-1]"
          }`}
        />

        <div className="w-25 h-1 bg-purple-primary absolute bottom-0 rounded-2xl" />
      </div>

      <BlogSliderCart />

      <div className="flex justify-center mb-5">
        <Link to={"/blogs"}>
          <button
            type="button"
            className="px-8 py-2.5 bg-purple-primary text-default-light font-bold rounded-2xl shadow-3xl transition-all active:scale-95 text-sm cursor-pointer"
          >
            <T>مشاهده بیشتر</T>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BlogSlider;