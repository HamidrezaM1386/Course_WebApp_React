import coursePlaceholder from "../../assets/images/js.svg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";
import BlogDetail from "../../pages/BlogDetail/BlogDetail";
import { useTopBlog } from "../../queries/useTopBlog";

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
        <button className="blog-swiper-prev absolute right-0 z-10 w-9 h-9 bg-purple-primary mr-5 rounded-xl px-1.75 cursor-pointer">
          <ChevronRight size={20} className="text-white" />
        </button>
        <button className="blog-swiper-next absolute left-0 z-10 w-9 h-9 bg-purple-primary ml-5 rounded-xl px-1.75 cursor-pointer">
          <ChevronLeft size={20} className="text-white" />
        </button>

        <Swiper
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
                    {blog.title}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="text-[12px] text-min-gray">
                    {blog.addUserFullName}
                  </span>
                  <p className="text-[12px] text-min-gray">24 مهر 1405</p>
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
    </>
  );
};

export default BlogSliderCart;
