import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";

import { useTopBlog } from "../../queries/useTopBlog";
import Date2 from "../../assets/icon/course detail/Date2.png";
import eye2 from "../../assets/icon/course detail/eye2.png";
import coursePlaceholder from "../../assets/images/js.svg";

import { T, useLanguageSwitcher } from "@magic-translate/react";
import BlogSliderSkeleton from "../../components/common/BlogDetailSlider";

const BlogSliderCart = () => {
  const { data: blogs, isLoading, isError, error } = useTopBlog();
  const [swiper, setSwiper] = useState(null);

  const navigate = useNavigate();
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const getErrorMessage = (err) => {
    if (!err) {
      return isRtl
        ? "خطای ناشناخته‌ای رخ داده است."
        : "An unknown error occurred.";
    }

    if (err.message === "Network Error" || err.code === "ERR_NETWORK") {
      return isRtl
        ? "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت خود را بررسی کنید."
        : "Could not connect to the server! Please check your internet connection.";
    }

    if (err.code === "ECONNABORTED" || err.message?.includes("timeout")) {
      return isRtl
        ? "پاسخی از سرور دریافت نشد؛ زمان درخواست به پایان رسید."
        : "No response received from the server; the request timed out.";
    }

    const status = err.response?.status;

    if (status) {
      const messages = {
        400: isRtl ? "درخواست نامعتبر است." : "Invalid request.",
        401: isRtl
          ? "برای مشاهده بلاگ‌ها دسترسی لازم وجود ندارد."
          : "You are not authorized to view the blogs.",
        403: isRtl
          ? "اجازه دسترسی به این بخش را ندارید."
          : "You do not have permission to access this section.",
        404: isRtl
          ? "اطلاعات بلاگ‌ها در سرور یافت نشد."
          : "Blog information was not found.",
        500: isRtl
          ? "سرور موقتاً با مشکل مواجه شده است."
          : "The server is temporarily unavailable.",
        502: isRtl
          ? "سرور موقتاً با مشکل مواجه شده است."
          : "The server is temporarily unavailable.",
        503: isRtl
          ? "سرور موقتاً با مشکل مواجه شده است."
          : "The server is temporarily unavailable.",
      };

      return (
        messages[status] ||
        (isRtl
          ? `خطایی با کد ${status} در سرور رخ داده است.`
          : `A server error occurred with status code ${status}.`)
      );
    }

    return isRtl
      ? "مشکلی در برقراری ارتباط با سرور پیش آمده است."
      : "A problem occurred while connecting to the server.";
  };

  if (isLoading) {
    return <BlogSliderSkeleton count={3} />;
  }

  if (isError) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-10" dir="rtl">
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500">
            <AlertCircle size={26} />
          </div>

          <p className="text-base font-bold text-red-600">
            {isRtl
              ? "خطا در بارگذاری بلاگ‌های برتر"
              : "Error loading top blogs"}
          </p>

          <p className="max-w-md text-sm text-red-500">
            {getErrorMessage(error)}
          </p>
        </div>
      </div>
    );
  }

  const blogList = Array.isArray(blogs) ? blogs : blogs?.news || [];

  return (
    <div dir="rtl">
      <div className="mb-6 mt-8 flex flex-col items-center justify-center gap-2 text-center sm:mt-10">
        <h2 className="text-xl font-bold text-default-black sm:text-2xl">
          <T key={`${currentLanguage}-top-blogs`}>
            {isRtl ? "بلاگ‌های برتر" : "Top Blogs"}
          </T>
        </h2>

        <div className="h-1 w-16 rounded-full bg-purple-primary" />
      </div>

      <div className="relative flex w-full items-center justify-center py-5">
        {/* دکمه حرکت به چپ */}
        <button
          type="button"
          onClick={() => swiper?.slideNext()}
          disabled={!swiper}
          aria-label={isRtl ? "حرکت به چپ" : "Move left"}
          className="absolute left-0 z-10 ml-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-purple-primary disabled:opacity-50"
        >
          <ChevronLeft size={20} className="text-white" />
        </button>

        {/* دکمه حرکت به راست */}
        <button
          type="button"
          onClick={() => swiper?.slidePrev()}
          disabled={!swiper}
          aria-label={isRtl ? "حرکت به راست" : "Move right"}
          className="absolute right-0 z-10 mr-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-purple-primary disabled:opacity-50"
        >
          <ChevronRight size={20} className="text-white" />
        </button>
        <div dir="ltr" className="w-full">
          <Swiper
            dir="rtl"
            key={currentLanguage}
            onSwiper={setSwiper}
            spaceBetween={2}
            slidesPerView="auto"
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 2,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 1,
              },
              1080: {
                slidesPerView: 3,
                spaceBetween: 2,
              },
            }}
            className="px-2 py-4"
          >
            {blogList.map((blog) => (
              <SwiperSlide key={blog.id} className="w-[360px] max-w-full py-4">
                <div
                  onClick={() => navigate(`/blog-detail/${blog.id}`)}
                  className="mx-auto flex min-h-[285px] w-[360px] max-w-full cursor-pointer flex-col justify-center gap-4 rounded-[32px] bg-default-light p-3 shadow-3xl transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="my-4 flex items-center justify-center">
                    <div className="flex h-[120px] w-[120px] items-center justify-center drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)]">
                      <img
                        src={
                          blog.currentImageAddress ||
                          blog.currentImageAddressTumb ||
                          coursePlaceholder
                        }
                        alt={blog.title || "Blog image"}
                        className="h-full w-full object-contain"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = coursePlaceholder;
                        }}
                      />
                    </div>
                  </div>

                  <div className="relative flex flex-row items-center justify-center px-2 py-2">
                    <p className="line-clamp-1 text-[15px] font-bold text-default-black">
                      <T key={`${currentLanguage}-${blog.title}`}>
                        {blog.title}
                      </T>
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <span className="text-[12px] text-min-gray">
                      <T key={`${currentLanguage}-${blog.addUserFullName}`}>
                        {blog.addUserFullName}
                      </T>
                    </span>

                    <span className="flex items-center gap-1 text-[12px] text-min-gray">
                      {isRtl ? "24 مهر 1405" : "16 October 2026"}
                      <img src={Date2} alt="" className="h-4 w-4" />
                    </span>

                    <span className="flex items-center gap-1 text-[12px] text-min-gray">
                      {Number(blog.currentView || 0).toLocaleString(
                        isRtl ? "fa-IR" : "en-US",
                      )}
                      <img src={eye2} alt="" className="h-3 w-4" />
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => navigate("/blogs")}
          className="cursor-pointer rounded-full bg-purple-primary px-9 py-3 text-white shadow-lg transition hover:opacity-90"
        >
          <T key={`${currentLanguage}-view-more-blogs`}>
            {isRtl ? "مشاهده بیشتر" : "View More"}
          </T>
        </button>
      </div>
    </div>
  );
};

export default BlogSliderCart;
