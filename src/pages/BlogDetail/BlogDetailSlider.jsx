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
const BlogSliderCart = () => {
  const { data: blogs, isLoading, isError, error } = useTopBlog();
  const navigate = useNavigate();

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
      <div className="w-full max-w-7xl mx-auto px-4 py-16 flex justify-center items-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-purple-primary border-t-transparent animate-spin"></div>

          <p className="text-default-black font-medium text-sm">
            در حال دریافت بلاگ‌های برتر...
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
            خطا در بارگذاری بلاگ‌های برتر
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
      <div className=" mt-8 mb-6 flex flex-col items-center justify-center gap-2 text-center sm:mt-10">
        <h2 className="text-xl font-bold text-default-black sm:text-2xl">
          بلاگ‌های برتر
        </h2>

        <div className="h-1 w-16 rounded-full bg-purple-primary" />
      </div>
      <div className="w-full flex items-center justify-center py-5 relative ">
        <button
          className="blog-swiper-prev absolute right-0 z-10 w-9 h-9 bg-purple-primary mr-5 rounded-xl px-1.75 cursor-pointer"
          type="button"
        >
          <ChevronRight size={20} className="text-white" />
        </button>

        <button
          className="blog-swiper-next absolute left-0 z-10 w-9 h-9 bg-purple-primary ml-5 rounded-xl px-1.75 cursor-pointer"
          type="button"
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
          {(Array.isArray(blogs) ? blogs : blogs?.news)?.map((blog) => (
            <SwiperSlide key={blog.id} className="w-[360px] max-w-full py-4  ">
              <div
                onClick={() => navigate(`/blog-detail/${blog.id}`)}
                className="mx-auto w-[360px] max-w-full min-h-[285px] bg-default-light rounded-[32px] p-3  shadow-3xl flex flex-col justify-center gap-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="my-4 flex justify-center items-center">
                  <div className="w-[120px] h-[120px] flex items-center justify-center drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)]">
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

                <div className="flex items-center justify-center flex-row px-2 py-2 relative">
                  <p className="font-bold text-[15px] line-clamp-1 text-default-black">
                    {blog.title}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="text-[12px] text-min-gray">
                    {blog.addUserFullName}
                  </span>

                  <span className="flex items-center gap-1 text-[12px] text-min-gray">
                    24 مهر 1405
                    <img src={Date2} alt="" className="w-4 h-4" />
                  </span>

                  <span className="flex items-center gap-1 text-[12px] text-min-gray">
                    {blog.currentView}
                    <img src={eye2} alt="" className="w-4 h-3" />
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
          className="bg-purple-primary text-white
          px-9 py-3 rounded-full shadow-lg
          hover:opacity-90 transition cursor-pointer"
        >
          مشاهده بیشتر
        </button>
      </div>
    </>
  );
};

export default BlogSliderCart;
