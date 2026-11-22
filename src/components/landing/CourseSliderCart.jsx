import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

import coursePlaceholder from "../../assets/images/react.svg";
import FavoriteCourseButton from "../common/FavoriteCourseButton";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";

import { useTopCourses } from "../../queries/useTopCourses";
import { useNavigate } from "react-router-dom";
const CourseSliderCart = () => {
  const { data: course, isLoading, isError, error } = useTopCourses();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favoriteCourses")) || [];
    setFavorites(saved);
  }, []);

  const handleAddOrRemoveFavorite = (courseItem) => {
    const isAlreadyFavorite = favorites.some(
      (item) => item.title === courseItem.title,
    );
    let updated;

    if (isAlreadyFavorite) {
      updated = favorites.filter((item) => item.title !== courseItem.title);
      toast.error("دوره از علاقه مندی ها حذف شد");
    } else {
      updated = [...favorites, courseItem];
      toast.success("دوره به علاقه مندی ها اضافه شد");
    }

    setFavorites(updated);
    localStorage.setItem("favoriteCourses", JSON.stringify(updated));
  };

  // error handling persian language
  const getPersianErrorMessage = (err) => {
    if (!err) return "خطای ناشناخته‌ای رخ داده است.";

    if (err.message === "Network Error" || err.code === "ERR_NETWORK") {
      return "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت یا فیلترشکن خود را بررسی کنید.";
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
          return `خطایی با کد ${status} در سرور رخ داده است.`;
      }
    }

    return "مشکلی در برقراری ارتباط با سرور پیش آمده است.";
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 py-16 flex justify-center items-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-purple-primary border-t-transparent animate-spin"></div>
          <p className="text-default-black font-medium text-sm">
            در حال دریافت دوره‌های برتر...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 py-10" dir="rtl">
        <div className="bg-red-50/70 border border-red-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500">
            <AlertCircle size={26} />
          </div>
          <p className="font-bold text-red-600 text-base">
            خطا در بارگذاری دوره‌های برتر
          </p>
          <p className="text-sm text-red-500 max-w-md">
            {getPersianErrorMessage(error)}
          </p>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="w-full flex items-center justify-center py-5 relative">
        <button className="course-swiper-prev absolute right-0 z-10 w-9 h-9 bg-purple-primary mr-5 rounded-xl px-1.75 cursor-pointer">
          <ChevronRight size={20} className="text-white" />
        </button>
        <button className="course-swiper-next absolute left-0 z-10 w-9 h-9 bg-purple-primary ml-5 rounded-xl px-1.75 cursor-pointer">
          <ChevronLeft size={20} className="text-white" />
        </button>

        <Swiper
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
                    {course.statusName}
                  </span>
                  <span className="w-[80px] h-[25px] bg-purple-primary text-xs text-white rounded-2xl flex items-center justify-center">
                    {course.levelName}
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

                <div className="flex items center justify-between flex-row px-2 py-3 relative">
                  <p className="font-bold text-[23px] line-clamp-1 text-default-black">
                    {course.title}
                  </p>
                  <img src="src/assets/icon/landing/shape_61.svg" alt="" />
                  <div className="w-26 h-1 bg-purple-primary absolute bottom-0 rounded-full"></div>
                </div>

                <span className="flex items-center justify-start text-xs text-default-black">
                  {course.teacherName}
                </span>

                <div className="flex items-center justify-between gap-2 pl-3">
                  <p className="text-purple-primary text-[23px] font-bold">
                    4،500،000
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <FavoriteCourseButton
                      courseId={course.courseId || course.id}
                      iconSrc="src/assets/icon/landing/favourite.svg"
                      iconClassName="w-5 h-5"
                      className="w-9 h-9 bg-default-light border-2 border-purple-primary flex items-center justify-center rounded-md cursor-pointer"
                    />
                    <button
                      type="button"
                      aria-label="افزودن به سبد خرید"
                      className="w-9 h-9 bg-purple-primary flex items-center justify-center rounded-md cursor-pointer"
                    >
                      <img
                        src="src/assets/icon/landing/shopping basket.svg"
                        alt="سبد خرید"
                        className="w-5 h-5"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default CourseSliderCart;
