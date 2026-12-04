
import coursePlaceholder from "../../assets/images/js.svg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";

import { useTopBlog } from "../../queries/useTopBlog";
import Date2 from "../../assets/icon/course detail/Date2.png";
import eye2 from "../../assets/icon/course detail/eye2.png";

import { T, useLanguageSwitcher } from "@magic-translate/react";

const BlogSliderCart = () => {
  const { data: blogs, isLoading, isError, error } = useTopBlog();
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
        ? "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت یا فیلترشکن خود را بررسی کنید."
        : "Could not connect to the server! Please check your internet connection.";
    }

    if (err.code === "ECONNABORTED" || err.message?.includes("timeout")) {
      return isRtl
        ? "پاسخی از سرور دریافت نشد؛ زمان درخواست به پایان رسید."
        : "No response received from the server; the request timed out.";
    }

    const status = err.response?.status;

    if (status) {
      switch (status) {
        case 400:
          return isRtl
            ? "درخواست نامعتبر است؛ اطلاعات ارسالی صحیح نمی‌باشد."
            : "Invalid request. The submitted information is incorrect.";

        case 401:
          return isRtl
            ? "برای مشاهده بلاگ‌ها دسترسی لازم وجود ندارد."
            : "You are not authorized to view the blogs.";

        case 403:
          return isRtl
            ? "اجازه دسترسی به این بخش را ندارید."
            : "You do not have permission to access this section.";

        case 404:
          return isRtl
            ? "اطلاعات بلاگ‌ها در سرور یافت نشد."
            : "Blog information was not found on the server.";

        case 500:
        case 502:
        case 503:
          return isRtl
            ? "سرور موقتاً با مشکل مواجه شده است؛ لطفاً کمی بعد مجدداً تلاش کنید."
            : "The server is temporarily unavailable. Please try again later.";

        default:
          return isRtl
            ? `خطایی با کد ${status} در سرور رخ داده است.`
            : `A server error occurred with status code ${status}.`;
      }
    }

    return isRtl
      ? "مشکلی در برقراری ارتباط با سرور پیش آمده است."
      : "A problem occurred while connecting to the server.";
  };

  if (isLoading) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="w-full max-w-7xl mx-auto px-4 py-16 flex justify-center items-center"
      >
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-purple-primary border-t-transparent animate-spin"></div>

          <p className="text-default-black font-medium text-sm">
            {isRtl
              ? "در حال دریافت بلاگ‌های برتر..."
              : "Loading top blogs..."}
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="w-full max-w-7xl mx-auto px-4 py-10"
      >
        <div className="bg-red-50/70 border border-red-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500">
            <AlertCircle size={26} />
          </div>

          <p className="font-bold text-red-600 text-base">
            {isRtl
              ? "خطا در بارگذاری بلاگ‌های برتر"
              : "Error loading top blogs"}
          </p>

          <p className="text-sm text-red-500 max-w-md">
            {getErrorMessage(error)}
          </p>
        </div>
      </div>
    );
  }

  const blogList = Array.isArray(blogs) ? blogs : blogs?.news;

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <div className="mt-8 mb-6 flex flex-col items-center justify-center gap-2 text-center sm:mt-10">
        <h2 className="text-xl font-bold text-default-black sm:text-2xl">
          <T key={`${currentLanguage}-top-blogs`}>
            {isRtl ? "بلاگ‌های برتر" : "Top Blogs"}
          </T>
        </h2>

        <div className="h-1 w-16 rounded-full bg-purple-primary" />
      </div>

      <div className="w-full flex items-center justify-center py-5 relative">
        <button
          className="blog-swiper-prev absolute right-0 z-10 w-9 h-9 bg-purple-primary mr-5 rounded-xl px-1.75 cursor-pointer"
          type="button"
          aria-label={isRtl ? "بلاگ قبلی" : "Previous blog"}
        >
          <ChevronRight size={20} className="text-white" />
        </button>

        <button
          className="blog-swiper-next absolute left-0 z-10 w-9 h-9 bg-purple-primary ml-5 rounded-xl px-1.75 cursor-pointer"
          type="button"
          aria-label={isRtl ? "بلاگ بعدی" : "Next blog"}
        >
          <ChevronLeft size={20} className="text-white" />
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".blog-swiper-prev",
            nextEl: ".blog-swiper-next",
          }}
          spaceBetween={2}
          slidesPerView={"auto"}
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
          className="py-4 px-2"
        >
          {blogList?.map((blog) => (
            <SwiperSlide
              key={blog.id}
              className="w-[360px] max-w-full py-4"
            >
              <div
                onClick={() => navigate(`/blog-detail/${blog.id}`)}
                className="mx-auto w-[360px] max-w-full min-h-[285px] bg-default-light rounded-[32px] p-3 shadow-3xl flex flex-col justify-center gap-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="my-4 flex justify-center items-center">
                  <div className="w-[120px] h-[120px] flex items-center justify-center drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)]">
                    <img
                      src={
                        blog.currentImageAddress ||
                        blog.currentImageAddressTumb ||
                        coursePlaceholder
                      }
                      alt={blog.title || "Blog image"}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = coursePlaceholder;
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-center flex-row px-2 py-2 relative">
                  <p className="font-bold text-[15px] line-clamp-1 text-default-black">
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

                    <img
                      src={Date2}
                      alt=""
                      className="w-4 h-4"
                    />
                  </span>

                  <span className="flex items-center gap-1 text-[12px] text-min-gray">
                    {Number(blog.currentView || 0).toLocaleString(
                      isRtl ? "fa-IR" : "en-US"
                    )}

                    <img
                      src={eye2}
                      alt=""
                      className="w-4 h-3"
                    />
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex justify-center mt-10">
        <button
          type="button"
          onClick={() => navigate("/blogs")}
          className="bg-purple-primary text-white px-9 py-3 rounded-full shadow-lg hover:opacity-90 transition cursor-pointer"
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
