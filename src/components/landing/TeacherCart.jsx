import { useTopTeacher } from "../../queries/useTopTeacher";
import { AlertCircle } from "lucide-react";
import { T, useLanguageSwitcher } from "@magic-translate/react";
import AppSkeleton from "../common/Skeleton";
const TeacherCart = () => {
  const { data: teacher, isLoading, isError, error } = useTopTeacher();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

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
          return ` خطایی با کد ${status} در سرور رخ داده است.`;
      }
    }

    return "مشکلی در برقراری ارتباط با سرور پیش آمده است.";
  };

if (isLoading) {
  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="flex flex-col lg:flex-row items-center justify-center gap-20 lg:gap-15 w-full mt-30 mb-10 px-4"
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className={`relative flex flex-col items-center justify-center w-full ${
            index === 1
              ? "max-w-[380px] lg:w-[380px] h-64 lg:h-[295px] border border-purple-color"
              : "max-w-[340px] lg:w-[340px] h-64"
          } rounded-[40px] bg-default-light shadow-3xl p-5`}
        >
          {/* Teacher Image */}
          <div
            className={`absolute ${
              index === 1
                ? "-top-16 lg:-top-20 w-32 lg:w-35"
                : "-top-16 w-30"
            }`}
          >
            <AppSkeleton
              width="100%"
              height={110}
              borderRadius={20}
            />
          </div>

          {/* Rating */}
          <div className="flex items-center justify-center gap-2 w-full h-13 mt-8">
            <AppSkeleton width={35} height={22} />
            <AppSkeleton width={28} height={36} borderRadius={6} />
          </div>

          {/* Teacher Name */}
          <div className="flex items-center justify-center w-full px-3 h-10">
            <AppSkeleton width={130} height={20} />
          </div>

          {/* Description */}
          <div className="flex flex-col items-center justify-center w-full px-6 gap-2">
            <AppSkeleton width="95%" height={12} />
            <AppSkeleton width="85%" height={12} />
            <AppSkeleton width="65%" height={12} />
          </div>
        </div>
      ))}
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
            <T>خطا در بارگذاری استاد های برتر</T>
          </p>

          <p className="text-sm text-red-500 max-w-md">
            <T>{getPersianErrorMessage(error)}</T>
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {teacher?.map((teacher, index) => (
        <div
          key={teacher.id ?? index}
          dir={isRtl ? "rtl" : "ltr"}
          className="flex flex-col lg:flex-row items-center justify-center gap-20 lg:gap-15 w-full mt-30 mb-10 px-4"
        >
          <div className="relative flex flex-col items-center justify-center w-full max-w-[340px] lg:w-[340px] h-64 rounded-[40px] bg-default-light shadow-3xl">
            <div className="absolute -top-16 w-30">
              <img
                src="src/assets/images/Theacher.svg"
                alt={teacher.fullName}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-center gap-2 w-full h-13 mt-8">
              <span className="fonte-KalamehNumberBold text-xl text-default-black">
                4.6
              </span>
              <img
                src="src/assets/icon/landing/medal-second-place.svg"
                alt="رتبه دوم"
                className="w-7 h-9"
              />
            </div>

            <div className="flex items-center justify-center w-full px-3 h-10">
              <span className="fonte-KalamehNumberBold text-base text-default-black">
                <T>{teacher.fullName}</T>
              </span>
            </div>
            <div className="flex items-center justify-center w-full px-6">
              <p className="font-KalamehNumberBold text-xs text-center text-md-gray leading-5">
                {currentLanguage === "fa"
                  ? "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
                  : "Lorem ipsum is placeholder text commonly used in graphic design and publishing."}
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center border border-purple-color w-full max-w-[380px] lg:w-[380px] h-64 lg:h-[295px] rounded-[40px] bg-default-light shadow-3xl">
            <div className="absolute -top-16 lg:-top-20 w-32 lg:w-35">
              <img
                src="src/assets/images/Theacher.svg"
                alt={teacher.fullName}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-center gap-2 w-full h-13 mt-8">
              <span className="fonte-KalamehNumberBold text-xl text-default-black">
                4.8
              </span>
              <img
                src="src/assets/icon/landing/medal-first-place.svg"
                alt="رتبه اول"
                className="w-7 h-9"
              />
            </div>

            <div className="flex items-center justify-center w-full px-3 h-10">
              <span className="fonte-KalamehNumberBold text-base text-default-black">
                <T>{teacher.fullName}</T>
              </span>
            </div>

            <div className="flex items-center justify-center w-full px-6">
              <p className="font-KalamehNumberBold text-xs text-center text-md-gray leading-5">
                {currentLanguage === "fa"
                  ? "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
                  : "Lorem ipsum is placeholder text commonly used in graphic design and publishing."}
              </p>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center w-full max-w-[340px] lg:w-[340px] h-64 rounded-[40px] bg-default-light shadow-3xl">
            <div className="absolute -top-16 w-30">
              <img
                src="src/assets/images/Theacher.svg"
                alt={teacher.fullName}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-center gap-2 w-full h-13 mt-8">
              <span className="fonte-KalamehNumberBold text-xl text-default-black">
                4.5
              </span>
              <img
                src="src/assets/icon/landing/medal-second-place (1).svg"
                alt="رتبه سوم"
                className="w-7 h-9"
              />
            </div>

            <div className="flex items-center justify-center w-full px-3 h-10">
              <span className="fonte-KalamehNumberBold text-base text-default-black">
                <T>{teacher.fullName}</T>
              </span>
            </div>

            <div className="flex items-center justify-center w-full px-6">
              <p className="font-KalamehNumberBold text-xs text-center text-md-gray leading-5">
                {currentLanguage === "fa"
                  ? "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
                  : "Lorem ipsum is placeholder text commonly used in graphic design and publishing."}
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default TeacherCart;
