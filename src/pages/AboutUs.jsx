
import { Link } from "react-router-dom";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { useLanguageSwitcher } from "@magic-translate/react";

const AboutUs = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-default-light text-default-black mt-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-7 sm:px-8 lg:pb-24">
        {/* Breadcrumb */}
        <div className="hidden h-10 w-full flex-row items-center justify-center text-sm lg:flex">
          <img
            src="/src/assets/icon/courses/home_alt_fill.svg"
            alt=""
            className={`h-5 w-5 md:h-6 md:w-6 ${isRtl ? "ml-2" : "mr-2"}`}
          />

          <Link
            to="/"
            className="mt-1 flex flex-row items-center text-md-gray md:mt-2"
          >
            {isRtl ? "خانه" : "Home"}
            {isRtl ? (
              <ChevronLeft size={18} className="-mt-0.5 cursor-default" />
            ) : (
              <ChevronRight size={18} className="-mt-0.5 cursor-default" />
            )}
          </Link>

          <Link
            to="/about"
            className={`mt-1 flex flex-row items-center font-bold text-purple-color md:mt-2 ${
              isRtl ? "mr-1" : "ml-1"
            }`}
          >
            {isRtl ? "درباره ما" : "About Us"}
          </Link>
        </div>

        {/* Hero Section */}
        <section className="relative mt-8 overflow-hidden rounded-[28px] bg-default-light shadow-3xl sm:mt-12 sm:rounded-[36px]">
          <div className="grid lg:min-h-[510px] lg:grid-cols-[1.15fr_1fr]">
            <div className="relative flex flex-col justify-between p-7 sm:p-12 lg:p-14">
              <div className="flex items-center gap-2 text-xs text-md-gray">
                <span className="h-2 w-2 rounded-full bg-purple-primary" />
                {isRtl
                  ? "کمی بیشتر با ما آشنا شوید"
                  : "Get to Know Us Better"}
              </div>

              <div className="pb-8 pt-12 lg:py-12">
                <h1 className="font-[KalamehNumberBold] text-5xl leading-tight sm:text-6xl lg:text-7xl">
                  {isRtl ? (
                    <>
                      دربارهٔ <span className="text-purple-primary">ما</span>
                    </>
                  ) : (
                    <>
                      About <span className="text-purple-primary">Us</span>
                    </>
                  )}
                </h1>

                <p className="mt-7 max-w-sm text-sm leading-8 text-md-gray sm:text-base">
                  {isRtl
                    ? "اینجا می‌توانید دوره‌ها را بررسی کنید، درباره‌شان بخوانید و آموزش مناسب خودتان را انتخاب کنید."
                    : "Here, you can explore courses, learn about them, and choose the right learning path for yourself."}
                </p>
              </div>

              <a
                href="#about-story"
                className="inline-flex w-fit items-center gap-3 text-sm text-default-black transition hover:text-purple-primary"
              >
                {isRtl ? "بیشتر بخوانید" : "Read More"}

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-primary/20">
                  {isRtl ? (
                    <ArrowDownLeft size={17} aria-hidden="true" />
                  ) : (
                    <ArrowDownLeft
                      size={17}
                      className="rotate-180"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </a>
            </div>

            {/* Decorative Section */}
            <div
              aria-hidden="true"
              className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-purple-primary sm:min-h-[360px] lg:min-h-full"
            >
              <div className="absolute h-[330px] w-[330px] rounded-full border border-white/15 sm:h-[420px] sm:w-[420px]" />
              <div className="absolute h-[240px] w-[240px] rounded-full border border-white/20 sm:h-[310px] sm:w-[310px]" />
              <div className="absolute h-[150px] w-[150px] rounded-full border border-white/25 sm:h-[200px] sm:w-[200px]" />

              <Plus
                className={`absolute ${
                  isRtl ? "right-7" : "left-7"
                } top-7 text-white/60`}
                size={22}
                strokeWidth={1}
              />

              <Plus
                className={`absolute ${
                  isRtl ? "left-7" : "right-7"
                } bottom-7 text-white/60`}
                size={22}
                strokeWidth={1}
              />

              <div className="relative select-none animate-[wiggle_4s_ease-in-out_infinite] -rotate-12 rounded-[22px] border border-white/30 bg-white/10 px-10 py-6 text-white backdrop-blur-sm sm:px-14 sm:py-9">
                <span
                  dir="ltr"
                  className="block font-mono text-6xl tracking-tighter sm:text-8xl"
                >
                  &lt; / &gt;
                </span>
              </div>

              <span className="absolute bottom-7 right-7 text-xs text-white/60">
                {isRtl
                  ? "آموزش · تجربه · مهارت"
                  : "Learning · Experience · Skills"}
              </span>
            </div>
          </div>
        </section>

        {/* About Story */}
        <section
          id="about-story"
          aria-labelledby="story-title"
          className="grid scroll-mt-24 gap-6 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
        >
          <div>
            <span className="text-xs text-purple-primary">
              {isRtl ? "درباره این مجموعه" : "About Our Platform"}
            </span>

            <h2
              id="story-title"
              className="mt-4 font-[KalamehNumberBold] text-2xl leading-relaxed sm:text-3xl"
            >
              {isRtl ? (
                <>
                  قبل از انتخاب دوره،
                  <br />
                  باید آن را بشناسید.
                </>
              ) : (
                <>
                  Before Choosing a Course,
                  <br />
                  Get to Know It First.
                </>
              )}
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-8 text-md-gray sm:text-base sm:leading-9">
            <p>
              {isRtl
                ? "انتخاب دوره فقط به اسم آن نیست. موضوع آموزش، مدرس، زمان و هزینه، همه در تصمیم شما نقش دارند. برای همین، اطلاعات دوره‌ها را کنار هم قرار داده‌ایم تا راحت‌تر بررسی‌شان کنید."
                : "Choosing a course is about more than its name. The subject, instructor, duration, and cost all play a role in your decision. That's why we've brought course information together to make comparing them easier."}
            </p>

            <p>
              {isRtl
                ? "اگر هنوز انتخاب نکرده‌اید، می‌توانید دوره‌های موردنظرتان را در علاقه‌مندی‌ها نگه دارید و بعداً از داشبورد به آن‌ها برگردید."
                : "If you haven't made your choice yet, you can save courses to your favorites and return to them later from your dashboard."}
            </p>
          </div>
        </section>

        {/* Details Section */}
        <section
          aria-labelledby="details-title"
          className="border-y border-purple-primary/15 py-8 sm:py-10"
        >
          <div className="mb-7 flex items-center gap-3">
            <span
              className="h-1 w-7 rounded-full bg-purple-primary"
              aria-hidden="true"
            />

            <h2
              id="details-title"
              className="font-[KalamehNumberBold] text-lg"
            >
              {isRtl ? "در این سایت" : "What You'll Find Here"}
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            <div>
              <span className="text-xs text-purple-primary">
                {isRtl ? "۰۱ / دوره‌ها" : "01 / Courses"}
              </span>

              <h3 className="mt-3 font-[KalamehNumberBold] text-xl">
                {isRtl ? "بررسی و انتخاب" : "Explore and Choose"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-md-gray">
                {isRtl
                  ? "دوره‌ها را ببینید و موضوع، مدرس و هزینه آن‌ها را بررسی کنید."
                  : "Explore courses and review their topics, instructors, and prices."}
              </p>
            </div>

            <div>
              <span className="text-xs text-purple-primary">
                {isRtl ? "۰۲ / علاقه‌مندی‌ها" : "02 / Favorites"}
              </span>

              <h3 className="mt-3 font-[KalamehNumberBold] text-xl">
                {isRtl ? "برای بعد نگه دارید" : "Save for Later"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-md-gray">
                {isRtl
                  ? "با ورود به حساب، دوره‌هایی را که پسندیده‌اید به لیست خود اضافه کنید."
                  : "Sign in to add the courses you like to your favorites list."}
              </p>
            </div>

            <div>
              <span className="text-xs text-purple-primary">
                {isRtl ? "۰۳ / مقاله‌ها" : "03 / Articles"}
              </span>

              <h3 className="mt-3 font-[KalamehNumberBold] text-xl">
                {isRtl ? "بیشتر بخوانید" : "Read and Learn More"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-md-gray">
                {isRtl
                  ? "برای مطالعه بیشتر، به بخش مقاله‌های سایت سر بزنید."
                  : "Visit our blog section to read more and expand your knowledge."}
              </p>
            </div>
          </div>
        </section>

        {/* Call To Action */}
        <section className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-default-light p-7 shadow-3xl sm:mt-14 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-[KalamehNumberBold] text-xl sm:text-2xl">
              {isRtl
                ? "دنبال چه آموزشی هستید؟"
                : "What Would You Like to Learn?"}
            </h2>

            <p className="mt-2 text-sm leading-7 text-md-gray">
              {isRtl
                ? "از لیست دوره‌ها شروع کنید."
                : "Start by exploring our courses."}
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex w-full shrink-0 items-center justify-center gap-5 rounded-xl bg-purple-primary px-6 py-4 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-primary sm:w-auto"
          >
            {isRtl ? "مشاهده دوره‌ها" : "Explore Courses"}

            {isRtl ? (
              <ArrowLeft size={18} aria-hidden="true" />
            ) : (
              <ArrowRight size={18} aria-hidden="true" />
            )}
          </Link>
        </section>
      </div>
    </main>
  );
};

export default AboutUs;
