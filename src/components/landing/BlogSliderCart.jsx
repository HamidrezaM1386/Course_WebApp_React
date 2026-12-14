import coursePlaceholder from "../../assets/images/js.svg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";
import { T, useLanguageSwitcher } from "@magic-translate/react";
import { useTopBlog } from "../../queries/useTopBlog";
import AppSkeleton from "../common/Skeleton";
const BlogSliderCart = () => {
  const { data: blogs, isLoading, isError, error } = useTopBlog();
  const navigate = useNavigate();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const getPersianErrorMessage = (err) => {
    if (!err) return "خطای ناشناخته‌ای رخ داده است.";

    if (err.message === "Network Error" || err.code === "ERR_NETWORK") {
      return "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت خود را بررسی کنید.";
    }

    if (err.code === "ECONNABORTED" || err.message?.includes("timeout")) {
      return "پاسخی از سرور دریافت نشد؛ زمان درخواست به پایان رسید.";
    }

    const status = err.response?.status;

    if (status) {
      switch (status) {
        case 400:
          return "درخواست نامعتبر است؛ اطلاعات ارسالی صحیح نمی‌باشد.";
        case 401:
          return "برای مشاهده بلاگ‌ها دسترسی لازم وجود ندارد.";
        case 403:
          return "اجازه دسترسی به این بخش را ندارید.";
        case 404:
          return "اطلاعات بلاگ‌ها در سرور یافت نشد.";
        case 500:
        case 502:
        case 503:
          return "سرور موقتاً با مشکل مواجه شده است؛ لطفاً کمی بعد مجدداً تلاش کنید.";
        default:
          return ` خطایی با کد ${status} در سرور رخ داده است.`;
      }
    }

    return "مشکلی در برقراری ارتباط با سرور پیش آمده است.";
  };

  if (isLoading) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="w-full max-w-7xl mx-auto px-4 py-5"
      >
        <div className="w-full flex items-center justify-center relative">
          <Swiper
            key={currentLanguage}
            dir={isRtl ? "rtl" : "ltr"}
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView="auto"
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
              1080: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            className="w-full py-4 px-2"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <SwiperSlide key={index} className="w-[300px] max-w-full py-5">
                <div className="w-[300px] max-w-full bg-default-light rounded-[30px] p-3 shadow-3xl flex flex-col gap-4 m-auto">
                  {/* Blog Image */}
                  <AppSkeleton width="100%" height={180} borderRadius={22} />

                  {/* Blog Title */}
                  <div className="flex justify-center px-2 py-2">
                    <AppSkeleton width="85%" height={20} />
                  </div>

                  {/* Author */}
                  <div className="flex justify-center">
                    <AppSkeleton width={90} height={14} />
                  </div>

                  {/* Date & Views */}
                  <div className="flex items-center justify-between gap-2 px-2">
                    <AppSkeleton width={75} height={13} />
                    <AppSkeleton width={55} height={13} />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* View More Button */}
        <div className="flex justify-center mt-10">
          <AppSkeleton width={160} height={48} borderRadius={30} />
        </div>
      </div>
    );
  }
  if (isError) {
    return (
      <div
        className="w-full max-w-7xl mx-auto px-4 py-10"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <div className="bg-red-50/70 border border-red-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500">
            <AlertCircle size={26} />
          </div>

          <p className="font-bold text-red-600 text-base">
            <T>خطا در بارگذاری بلاگ‌های برتر</T>
          </p>

          <p className="text-sm text-red-500 max-w-md">
            <T>{getPersianErrorMessage(error)}</T>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex items-center justify-center py-5 relative"
    >
      <button
        className={`blog-swiper-prev absolute z-10 w-9 h-9 bg-purple-primary rounded-xl px-1.75 cursor-pointer ${
          isRtl ? "right-0 mr-5" : "left-0 ml-5"
        }`}
      >
        {isRtl ? (
          <ChevronRight size={20} className="text-white" />
        ) : (
          <ChevronLeft size={20} className="text-white" />
        )}
      </button>

      <button
        className={`blog-swiper-next absolute z-10 w-9 h-9 bg-purple-primary rounded-xl px-1.75 cursor-pointer ${
          isRtl ? "left-0 ml-5" : "right-0 mr-5"
        }`}
      >
        {isRtl ? (
          <ChevronLeft size={20} className="text-white" />
        ) : (
          <ChevronRight size={20} className="text-white" />
        )}
      </button>
      <Swiper
        key={currentLanguage}
        dir={isRtl ? "rtl" : "ltr"}
        modules={[Navigation]}
        navigation={{
          prevEl: ".blog-swiper-prev",
          nextEl: ".blog-swiper-next",
        }}
        spaceBetween={20}
        slidesPerView={"auto"}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 10,
          },
          1080: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
        }}
        className="py-4 px-2"
      >
        {(Array.isArray(blogs) ? blogs : blogs?.news)?.map((blog) => (
          <SwiperSlide key={blog.id} className="w-[330px] max-w-full py-5">
            <div className="w-[330px] max-w-full bg-default-light rounded-[32px] p-3 shadow-3xl flex flex-col justify-center gap-5 min-h-[305px] transition-transform duration-300 hover:-translate-y-1 m-auto cursor-pointer">
              <div
                onClick={() => navigate(`/blog-detail/${blog.id}`)}
                className="my-6 flex justify-center items-center cursor-pointer"
              >
                <div className="w-30 h-30 flex items-center justify-center drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)]">
                  <img
                    src={
                      blog.currentImageAddress || blog.currentImageAddressTumb
                    }
                    alt={blog.title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = coursePlaceholder;
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-center flex-row px-2 py-3 relative">
                <p className="font-bold text-[15px] line-clamp-1 text-default-black">
                  <T>{blog.title}</T>
                </p>
              </div>

              <div className="flex items-center justify-center gap-2">
                <span className="text-[12px] text-min-gray">
                  <T>{blog.addUserFullName}</T>
                </span>

                <p className="text-[12px] text-min-gray">
                  {isRtl ? "24 مهر 1405" : "October 16, 2026"}
                </p>

                <img
                  src="src/assets/icon/landing/calendar-02-stroke-rounded 2.svg"
                  alt=""
                  className="w-5 mb-1"
                />

                <span className="text-[12px] text-min-gray">
                  {blog.currentView}
                </span>

                <img
                  src="src/assets/icon/landing/eye.svg"
                  alt=""
                  className="w-5 mb-1"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BlogSliderCart;
