import React from "react";
import BlogSliderCart from "./BlogSliderCart";
import { Link } from "react-router-dom";

const BlogSlider = () => {
  return (
    <>
      <div className="w-full flex justify-center items-center flex-col bg-default-light ">
        <div className="w-90 h-20 flex items-center justify-center text-default-black relative mt-5">
          <h1 className="text-[36px] font-bold text-default-black">
            بلاگ های برتر هفته
          </h1>
          <img
            src="src/assets/icon/landing/Group.svg"
            alt=""
            className="absolute top-0 left-0 w-8"
          />
          <img
            src="src/assets/icon/landing/Star 1.svg"
            alt=""
            className="absolute top-0 right-0 w-5"
          />
          <img
            src="src/assets/icon/landing/Vector (1).svg"
            alt=""
            className="absolute top-17 left-0 w-7"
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
              مشاهده بیشتر
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default BlogSlider;
