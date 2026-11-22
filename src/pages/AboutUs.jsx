import { Link } from "react-router-dom";
import { ArrowDownLeft, ArrowLeft, ChevronLeft, Plus } from "lucide-react";

const AboutUs = () => {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-default-light text-default-black mt-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-7 sm:px-8 lg:pb-24">
        <div className="hidden w-full h-10 lg:flex items-center justify-center flex-row text-sm">
          <img
            src="src/assets/icon/courses/home_alt_fill.svg"
            alt=""
            className="w-5 md:w-6 ml-2"
          />
          <Link
            to={"/"}
            className="text-md-gray mt-1 md:mt-2 flex items-center flex-row"
          >
            خانه <ChevronLeft size={18} className="-mt-0.5 cursor-default" />
          </Link>
          <Link
            to={"/about"}
            className="font-bold text-purple-color mt-1 md:mt-2 flex items-center flex-row mr-1"
          >
             درباره ما
          </Link>
        </div>

        <section className="relative mt-8 overflow-hidden rounded-[28px] bg-default-light shadow-3xl sm:mt-12 sm:rounded-[36px]">
          <div className="grid lg:min-h-[510px] lg:grid-cols-[1.15fr_1fr]">
            <div className="relative flex flex-col justify-between p-7 sm:p-12 lg:p-14">
              <div className="flex items-center gap-2 text-xs text-md-gray">
                <span className="h-2 w-2 rounded-full bg-purple-primary" />
                کمی بیشتر با ما آشنا شوید
              </div>
              <div className="pb-8 pt-12 lg:py-12">
                <h1 className="font-[KalamehNumberBold] text-5xl leading-tight sm:text-6xl lg:text-7xl">
                  دربارهٔ <span className="text-purple-primary">ما</span>
                </h1>
                <p className="mt-7 max-w-sm text-sm leading-8 text-md-gray sm:text-base">
                  اینجا می‌توانید دوره‌ها را بررسی کنید، درباره‌شان بخوانید و
                  آموزش مناسب خودتان را انتخاب کنید.
                </p>
              </div>
              <a
                href="#about-story"
                className="inline-flex w-fit items-center gap-3 text-sm text-default-black transition hover:text-purple-primary"
              >
                بیشتر بخوانید
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-primary/20">
                  <ArrowDownLeft size={17} aria-hidden="true" />
                </span>
              </a>
            </div>

            <div
              aria-hidden="true"
              className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-purple-primary sm:min-h-[360px] lg:min-h-full"
            >
              <div className="absolute h-[330px] w-[330px] rounded-full border border-white/15 sm:h-[420px] sm:w-[420px]" />
              <div className="absolute h-[240px] w-[240px] rounded-full border border-white/20 sm:h-[310px] sm:w-[310px]" />
              <div className="absolute h-[150px] w-[150px] rounded-full border border-white/25 sm:h-[200px] sm:w-[200px]" />
              <Plus
                className="absolute right-7 top-7 text-white/60"
                size={22}
                strokeWidth={1}
              />
              <Plus
                className="absolute bottom-7 left-7 text-white/60"
                size={22}
                strokeWidth={1}
              />
              <div className="relative -rotate-12 rounded-[22px] border border-white/30 bg-white/10 px-10 py-6 text-white backdrop-blur-sm sm:px-14 sm:py-9 animate-[wiggle_4s_ease-in-out_infinite] select-none">
                <span
                  dir="ltr"
                  className="block font-mono text-6xl tracking-tighter sm:text-8xl"
                >
                  &lt; / &gt;
                </span>
              </div>
              <span className="absolute bottom-7 right-7 text-xs text-white/60">
                آموزش · تجربه · مهارت
              </span>
            </div>
          </div>
        </section>

        <section
          id="about-story"
          aria-labelledby="story-title"
          className="grid scroll-mt-24 gap-6 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
        >
          <div>
            <span className="text-xs text-purple-primary">
              درباره این مجموعه
            </span>
            <h2
              id="story-title"
              className="mt-4 font-[KalamehNumberBold] text-2xl leading-relaxed sm:text-3xl"
            >
              قبل از انتخاب دوره،
              <br />
              باید آن را بشناسید.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-8 text-md-gray sm:text-base sm:leading-9">
            <p>
              انتخاب دوره فقط به اسم آن نیست. موضوع آموزش، مدرس، زمان و هزینه،
              همه در تصمیم شما نقش دارند. برای همین، اطلاعات دوره‌ها را کنار هم
              قرار داده‌ایم تا راحت‌تر بررسی‌شان کنید.
            </p>
            <p>
              اگر هنوز انتخاب نکرده‌اید، می‌توانید دوره‌های موردنظرتان را در
              علاقه‌مندی‌ها نگه دارید و بعداً از داشبورد به آن‌ها برگردید.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="details-title"
          className="border-y border-purple-primary/15 py-8 sm:py-10"
        >
          <div className="mb-7 flex items-center gap-3">
            <span
              className="h-1 w-7 rounded-full bg-purple-primary"
              aria-hidden="true"
            />
            <h2 id="details-title" className="font-[KalamehNumberBold] text-lg">
              در این سایت
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            <div>
              <span className="text-xs text-purple-primary">۰۱ / دوره‌ها</span>
              <h3 className="mt-3 font-[KalamehNumberBold] text-xl">
                بررسی و انتخاب
              </h3>
              <p className="mt-3 text-sm leading-7 text-md-gray">
                دوره‌ها را ببینید و موضوع، مدرس و هزینه آن‌ها را بررسی کنید.
              </p>
            </div>
            <div>
              <span className="text-xs text-purple-primary">
                ۰۲ / علاقه‌مندی‌ها
              </span>
              <h3 className="mt-3 font-[KalamehNumberBold] text-xl">
                برای بعد نگه دارید
              </h3>
              <p className="mt-3 text-sm leading-7 text-md-gray">
                با ورود به حساب، دوره‌هایی را که پسندیده‌اید به لیست خود اضافه
                کنید.
              </p>
            </div>
            <div>
              <span className="text-xs text-purple-primary">۰۳ / مقاله‌ها</span>
              <h3 className="mt-3 font-[KalamehNumberBold] text-xl">
                بیشتر بخوانید
              </h3>
              <p className="mt-3 text-sm leading-7 text-md-gray">
                برای مطالعه بیشتر، به بخش مقاله‌های سایت سر بزنید.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-default-light p-7 shadow-3xl sm:mt-14 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-[KalamehNumberBold] text-xl sm:text-2xl">
              دنبال چه آموزشی هستید؟
            </h2>
            <p className="mt-2 text-sm leading-7 text-md-gray">
              از لیست دوره‌ها شروع کنید.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex w-full shrink-0 items-center justify-center gap-5 rounded-xl bg-purple-primary px-6 py-4 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-primary sm:w-auto"
          >
            مشاهده دوره‌ها
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
};

export default AboutUs;
