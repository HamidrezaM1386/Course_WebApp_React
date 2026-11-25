import { useState } from "react";
import {
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  CalendarDays,
} from "lucide-react";

import coursePlaceholder from "../../assets/images/react.svg";
import FavoriteCourseButton from "../../components/common/FavoriteCourseButton";
import favourite from "../../assets/icon/courses/favourite.svg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";

import { useTopCourses } from "../../queries/useTopCourses";

const CourseSliderCart = () => {
  const { data: course, isLoading, isError, error } = useTopCourses();

  const [swiper, setSwiper] = useState(null);
  const navigate = useNavigate();
  if (isLoading) {
    return (
      <div className="w-full py-16 flex justify-center items-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-purple-primary border-t-transparent animate-spin" />
          <p className="text-default-black font-medium text-sm">
            در حال دریافت اطلاعات مرتبط با دوره.....
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full py-10" dir="rtl">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col items-center gap-3">
          <AlertCircle size={26} className="text-red-500" />
          <p className="font-bold text-red-600">خطا در بارگذاری دوره‌ها</p>
          <p className="text-sm text-red-500">
            {error?.message || "مشکلی در دریافت اطلاعات رخ داده است."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full max-w-[1440px] mx-auto py-10 px-5" dir="rtl">
      {/* عنوان بخش */}
      <div className="flex flex-col items-center justify-center gap-4 mb-10">
        <h2 className="text-2xl font-bold text-default-black">
          دوره‌های مرتبط
        </h2>

        <div className="w-24 h-1 bg-purple-primary rounded-full" />
      </div>

      {/* اسلایدر دوره‌ها */}
      <div className="relative w-full overflow-visible">
        {/* فلش قبلی */}
        <button
          type="button"
          onClick={() => swiper?.slidePrev()}
          className="course-prev absolute right-0 top-1/2 -translate-y-1/2 z-10
          w-10 h-10 bg-purple-primary rounded-xl flex items-center justify-center
          text-white cursor-pointer"
        >
          <ChevronRight size={22} />
        </button>

        {/* فلش بعدی */}
        <button
          type="button"
          onClick={() => swiper?.slideNext()}
          className="course-next absolute left-0 top-1/2 -translate-y-1/2 z-10
          w-10 h-10 bg-purple-primary rounded-xl flex items-center justify-center
          text-white cursor-pointer"
        >
          <ChevronLeft size={22} />
        </button>

        <Swiper
          modules={[Navigation]}
          onSwiper={setSwiper}
          navigation={{
            prevEl: ".course-prev",
            nextEl: ".course-next",
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          className="!px-0 !py-8 "
        >
          {course?.map((item) => {
            console.log("Course Data:", item);

            return (
              <SwiperSlide key={item.id} className="h-auto">
                {/* کارت دوره */}
                <div
                  className="w-full min-h-[440px] bg-default-light
        rounded-[32px] p-6 shadow-3xl flex flex-col
        justify-between transition-transform duration-300
        hover:-translate-y-1"
                >
                  {/* برچسب‌ها */}
                  <div className="flex items-center justify-start gap-2">
                    <span
                      className="min-w-[80px] px-3 h-[30px]
            bg-purple-primary text-xs text-white rounded-full
            flex items-center justify-center"
                    >
                      {item.statusName}
                    </span>

                    <span
                      className="min-w-[80px] px-3 h-[30px]
            bg-purple-primary text-xs text-white rounded-full
            flex items-center justify-center"
                    >
                      {item.levelName}
                    </span>
                  </div>

                  {/* تصویر دوره */}
                  <div
                    onClick={() =>
                      navigate(`/courses/${item.courseId || item.id}`)
                    }
                    className="w-full h-[145px] flex items-center
          justify-center my-4 cursor-pointer"
                  >
                    <img
                      src={
                        item.imageAddress ||
                        item.tumbImageAddress ||
                        coursePlaceholder
                      }
                      alt={item.title}
                      className="w-36 h-36 object-contain
            drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)]"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = coursePlaceholder;
                      }}
                    />
                  </div>

                  {/* عنوان دوره */}
                  <div className="relative flex flex-col items-end gap-4 px-1 pb-3">
                    <h3
                      className="w-full text-right font-bold
            text-xl lg:text-[23px] text-default-black
            line-clamp-1"
                    >
                      {item.title}
                    </h3>

                    <div className="w-26 h-1 bg-purple-primary rounded-full" />
                  </div>

                  {/* نام مدرس */}
                  <div className="w-full flex justify-end px-1">
                    <span className="text-xs text-gray-500">
                      {item.teacherName}
                    </span>
                  </div>

                  {/* قیمت و دکمه‌ها */}
                  <div className="flex items-center justify-between gap-2 mt-4">
                    <div className="flex items-center gap-2">
                      {/* تقویم */}
                      <button
                        type="button"
                        aria-label="مشاهده زمان دوره"
                        className="w-10 h-10 bg-purple-primary
              rounded-xl flex items-center justify-center
              text-white cursor-pointer"
                      >
                        <CalendarDays size={21} />
                      </button>

                      {/* علاقه‌مندی */}
                      <FavoriteCourseButton
                        courseId={item.courseId || item.id}
                        iconSrc={favourite}
                        iconClassName="w-5 h-5"
                        className="w-10 h-10 bg-default-light
              border-2 border-purple-primary
              flex items-center justify-center
              rounded-xl cursor-pointer"
                      />
                    </div>

                    {/* قیمت */}
                    <p
                      className="text-purple-primary text-xl
            lg:text-[23px] font-bold whitespace-nowrap"
                    >
                      ۴،۵۰۰،۰۰۰
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* مشاهده بیشتر */}
      <div className="flex justify-center mt-10">
        <button
          type="button"
          onClick={() => navigate("/courses")}
          className="bg-purple-primary text-white
          px-9 py-3 rounded-full shadow-lg
          hover:opacity-90 transition cursor-pointer"
        >
          مشاهده بیشتر
        </button>
      </div>
    </section>
  );
};

export default CourseSliderCart;
