import ReserveCourseButton from "../common/ReserveCourseButton";
import coursePlaceholder from "../../assets/images/react.svg";
import FavoriteCourseButton from "../common/FavoriteCourseButton";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";

import { useTopCourses } from "../../queries/useTopCourses";
import { useNavigate } from "react-router-dom";
import { T, useLanguageSwitcher } from "@magic-translate/react";
import AppSkeleton from "../common/Skeleton";
const CourseSliderCart = () => {
  const { data: course, isLoading, isError, error } = useTopCourses();
  const navigate = useNavigate();
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";
  console.log("Current language:", currentLanguage);

  const getErrorMessage = (err) => {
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
          return "برای مشاهده دوره‌ها دسترسی لازم وجود ندارد.";
        case 403:
          return "اجازه دسترسی به این بخش را ندارید.";
        case 404:
          return "اطلاعات دوره‌ها در سرور یافت نشد.";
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="w-full bg-default-light rounded-[32px] p-3 shadow-3xl flex flex-col gap-5 min-h-[440px]"
          >
    
            <div className="flex items-center gap-2">
              <AppSkeleton
                width="80px"
                height={25}
                borderRadius={20}
              />
              <AppSkeleton
                width="80px"
                height={25}
                borderRadius={20}
              />
            </div>

        
            <div className="my-6 flex justify-center items-center">
              <AppSkeleton
                width="160px"
                height={120}
                borderRadius={16}
              />
            </div>

        
            <div className="flex items-center justify-between px-2 py-3">
              <AppSkeleton
                width="180px"
                height={28}
              />
            </div>

          
            <div className="px-1">
              <AppSkeleton
                width="110px"
                height={15}
              />
            </div>

            {/* Price & Buttons */}
            <div className="flex items-center justify-between gap-2 mt-auto pl-3">
              <AppSkeleton
                width="130px"
                height={28}
              />

              <div className="flex items-center gap-2">
                <AppSkeleton
                  width={36}
                  height={36}
                  borderRadius={6}
                />

                <AppSkeleton
                  width={36}
                  height={36}
                  borderRadius={6}
                />
              </div>
            </div>
          </div>
        ))}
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
            <T>خطا در بارگذاری دوره‌های برتر</T>
          </p>

          <p className="text-sm text-red-500 max-w-md">
            <T>{getErrorMessage(error)}</T>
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
        className={`course-swiper-prev absolute z-10 w-9 h-9 bg-purple-primary rounded-xl px-1.75 cursor-pointer ${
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
        className={`course-swiper-next absolute z-10 w-9 h-9 bg-purple-primary rounded-xl px-1.75 cursor-pointer ${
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
          prevEl: ".course-swiper-prev",
          nextEl: ".course-swiper-next",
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
        {course?.map((course) => (
          <SwiperSlide key={course.id} className="w-[330px] max-w-full py-5">
            <div className="w-[330px] max-w-full bg-default-light rounded-[32px] p-3 shadow-3xl flex flex-col justify-center gap-5 min-h-[440px] transition-transform duration-300 hover:-translate-y-1 m-auto">
              <div className="flex items-center flex-row gap-1">
                <span className="w-[80px] h-[25px] bg-purple-primary text-xs text-default-light rounded-2xl flex items-center justify-center">
                  <T>{course.statusName}</T>
                </span>

                <span className="w-[80px] h-[25px] bg-purple-primary text-xs text-white rounded-2xl flex items-center justify-center">
                  <T>{course.levelName}</T>
                </span>
              </div>

              <div
                onClick={() =>
                  navigate(`/courses/${course.courseId || course.id}`)
                }
                className="my-6 flex justify-center items-center cursor-pointer"
              >
                <div className="w-40 h-30 flex items-center justify-center drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)]">
                  <img
                    src={course.imageAddress || course.tumbImageAddress}
                    alt={course.title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = coursePlaceholder;
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between flex-row px-2 py-3 relative">
                <p className="font-bold text-[23px] line-clamp-1 text-default-black">
                  <T>{course.title}</T>
                </p>

                <img src="src/assets/icon/landing/shape_61.svg" alt="" />

                <div className="w-26 h-1 bg-purple-primary absolute bottom-0 rounded-full"></div>
              </div>

              <span className="flex items-center justify-start text-xs text-default-black">
                <T>{course.teacherName}</T>
              </span>

              <div className="flex items-center justify-between gap-2 pl-3">
                <p
                  className="text-purple-primary text-[23px] font-bold"
                  dir="ltr"
                >
                  {currentLanguage === "fa" ? "۴،۵۰۰،۰۰۰" : "4,500,000"}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <FavoriteCourseButton
                    courseId={course.courseId || course.id}
                    iconSrc="src/assets/icon/landing/favourite.svg"
                    iconClassName="w-5 h-5"
                    className="w-9 h-9 bg-default-light border-2 border-purple-primary flex items-center justify-center rounded-md cursor-pointer"
                  />

                  <ReserveCourseButton
                    courseId={course.courseId || course.id}
                    iconSrc="src/assets/icon/landing/shopping basket.svg"
                    iconClassName="w-5 h-5"
                    className="w-9 h-9 bg-purple-primary flex items-center justify-center rounded-md cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CourseSliderCart;
