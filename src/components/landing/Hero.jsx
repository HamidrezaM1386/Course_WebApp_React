import Avatar from "../../assets/icon/landing/Avatar1.png";
import Avatar2 from "../../assets/icon/landing/Avatar2.png";
import Laptop from "../../assets/images/LapTop.png";
import TopBahr from "../../assets/icon/landing/TopBahrIcon.png";
import StarIcon from "../../assets/icon/landing/StarIcon.png";
import { useLanguageSwitcher } from "@magic-translate/react";
import { T } from "@magic-translate/react";
import "../../style/index.css"
const Hero = () => {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full overflow-hidden -translate-y-20 pt-24 md:pt-28 lg:pt-32"
    >
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="
          mx-auto flex w-full max-w-[2000px] flex-col items-center
          gap-10 px-4 py-10
          md:flex-row md:justify-center md:gap-6 md:px-6
          lg:gap-8 lg:px-12 lg:py-16
          xl:px-20

          min-[1440px]:gap-[clamp(40px,calc(40px+(100vw-1440px)*0.04),60px)]
          min-[1440px]:px-[clamp(90px,calc(90px+(100vw-1440px)*0.12),150px)]
          min-[1440px]:py-[clamp(64px,calc(64px+(100vw-1440px)*0.08),104px)]
        "
      >
        <div
          className="
            relative z-10 flex w-full min-w-0 flex-col
            items-center text-center
            md:w-[52%] md:items-start md:text-start

            min-[1440px]:w-[48%]
          "
        >
          <p
            className="
              text-sm font-medium sm:text-base
              md:text-sm lg:text-lg

              min-[1440px]:text-[clamp(20px,calc(20px+(100vw-1440px)*0.016),28px)]
            "
          >
            <T>
              {" "}
              آموزش مدرن <span className="text-[#6246DF]">پیشرفت</span> سریع
            </T>
          </p>

          <div
            className="
              relative mt-3 lg:mt-5

              min-[1440px]:mt-[clamp(28px,calc(28px+(100vw-1440px)*0.024),40px)]
            "
          >
            <img
              src={TopBahr}
              alt=""
        className={`
  absolute
  ${
    isRtl
      ? "-left-6 -top-6 rotate-0 md:-left-8 md:-top-8"
   : "-right-11 -top-7 rotate-90 md:-right-13 md:-top-9 lg:-right-15 lg:-top-11"
  }
  w-7 md:w-9
  lg:w-[70px]
  min-[1440px]:w-[clamp(75px,calc(75px+(100vw-1440px)*0.05),100px)]
  transition-transform duration-300
`}
            />

            <h1
              className="
                text-4xl font-bold
                md:text-3xl lg:text-5xl xl:text-6xl

                min-[1440px]:text-[clamp(58px,calc(58px+(100vw-1440px)*0.052),84px)]
              "
            >
              <h1 className="text-black font-[KalamehNUmberBold]">
                {currentLanguage === "fa" ? (
                  <>
                    آکادمی کدنویسی <span className="text-[#6246DF]">بحر</span>
                  </>
                ) : (
                  <>
                    <span className="text-[#6246DF]">Bahr</span> Coding Academy
                  </>
                )}
              </h1>
            </h1>
          </div>

          <p
            className="
              mt-5 max-w-sm text-sm leading-7 text-[#707070]
              sm:max-w-md md:max-w-xs
              lg:mt-7 lg:max-w-md lg:text-base lg:leading-8
              xl:max-w-lg

              min-[1440px]:mt-[clamp(32px,calc(32px+(100vw-1440px)*0.024),44px)]
              min-[1440px]:max-w-[clamp(540px,calc(540px+(100vw-1440px)*0.24),660px)]
              min-[1440px]:text-[clamp(18px,calc(18px+(100vw-1440px)*0.016),26px)]
              min-[1440px]:leading-[clamp(36px,calc(36px+(100vw-1440px)*0.028),50px)]
            "
          >
            <T>
              {" "}
              آکادمی آموزش تخصصی برنامه نویسی بحر از کودکان تا بزرگسال لورم
              ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
              از طراحان گرافیک است.
            </T>
          </p>

          {/* BUTTONS */}

          <div
            className="
              mt-8 flex flex-col items-center gap-4
              md:flex-row md:gap-3
              lg:mt-10 lg:gap-6

              min-[1440px]:mt-[clamp(44px,calc(44px+(100vw-1440px)*0.024),56px)]
              min-[1440px]:gap-[clamp(28px,calc(28px+(100vw-1440px)*0.02),38px)]
            "
          >
            <button
              type="button"
              className="
                flex h-12 w-56 cursor-pointer items-center justify-center
                rounded-3xl border bg-[#6246DF]
                text-sm font-medium text-[#FCFCFC]
                shadow-[0_0px_30px_rgba(181,166,232,1)]
                md:h-10 md:w-36 md:text-xs
                lg:h-[45px] lg:w-[190px] lg:text-base
                min-[1440px]:h-[clamp(52px,calc(52px+(100vw-1440px)*0.064),84px)]
                min-[1440px]:w-[clamp(210px,calc(210px+(100vw-1440px)*0.2),310px)]
                min-[1440px]:text-[clamp(18px,calc(18px+(100vw-1440px)*0.016),26px)]
              "
            >
              <T>یادگیریت رو شروع کن!</T>
            </button>

            <button
              type="button"
              className="
                flex h-12 w-56 cursor-pointer items-center justify-center
                rounded-3xl border-2 border-[#6266DF]
                text-sm font-medium text-[#6246DF]
                shadow-[0_0px_30px_rgba(181,166,232,1)]
                md:h-10 md:w-36 md:text-xs
                lg:h-[45px] lg:w-[190px] lg:text-base

                min-[1440px]:h-[clamp(52px,calc(52px+(100vw-1440px)*0.064),84px)]
                min-[1440px]:w-[clamp(210px,calc(210px+(100vw-1440px)*0.2),310px)]
                min-[1440px]:text-[clamp(18px,calc(18px+(100vw-1440px)*0.016),26px)]
              "
            >
              <T> مشاهده دوره ها</T>
            </button>
          </div>

          <div
            className="
              mt-8 flex flex-col items-center gap-3
              md:items-start
              lg:mt-10 lg:gap-4

              min-[1440px]:mt-[clamp(44px,calc(44px+(100vw-1440px)*0.024),56px)]
              min-[1440px]:gap-[clamp(18px,calc(18px+(100vw-1440px)*0.016),26px)]
            "
          >
            <div className="flex items-center  gap-2 lg:gap-3 min-[1440px]:gap-[clamp(20px,calc(20px+(100vw-1440px)*0.016),28px)]">
              <img
                src={Avatar}
                alt=""
                className="
                  w-20 lg:w-[110px]

                  min-[1440px]:w-[clamp(125px,calc(125px+(100vw-1440px)*0.07),160px)]
                "
              />

              <span
                className="
                  text-xs font-bold lg:text-lg

                  min-[1440px]:text-[clamp(20px,calc(20px+(100vw-1440px)*0.016),28px)]
                "
              >
                +100
              </span>

              <p
                className="
                  text-xs font-medium lg:text-base

                  min-[1440px]:text-[clamp(18px,calc(18px+(100vw-1440px)*0.014),25px)]
                "
              >
                <T>دانشجو فعال در دوره</T>
              </p>
            </div>

            <div className="flex items-center gap-2 lg:gap-3 min-[1440px]:gap-[clamp(20px,calc(20px+(100vw-1440px)*0.016),28px)]">
              <img
                src={Avatar2}
                alt=""
                className="
                  w-20 lg:w-[110px]

                  min-[1440px]:w-[clamp(125px,calc(125px+(100vw-1440px)*0.07),160px)]
                "
              />

              <span
                className="
                  text-xs font-bold lg:text-lg

                  min-[1440px]:text-[clamp(20px,calc(20px+(100vw-1440px)*0.016),28px)]
                "
              >
                +50
              </span>

              <p
                className="
                  text-xs font-medium lg:text-base

                  min-[1440px]:text-[clamp(18px,calc(18px+(100vw-1440px)*0.014),25px)]
                "
              >
                <T> اساتید برتر جهان</T>
              </p>
            </div>
          </div>
        </div>

        <div
          className="
            relative hidden w-[42%] max-w-[430px] shrink-0
            md:block

            min-[1440px]:w-[clamp(500px,calc(500px+(100vw-1440px)*0.32),660px)]
            min-[1440px]:max-w-[660px]
          "
        >
          <div
            className="
              absolute -left-[8%] bottom-[14%]
              h-[70%] w-[70%] -rotate-[15deg]
              rounded-t-[40%] bg-[#F0EDFC]
            "
          />
          <div
            className="
              absolute -right-[8%] top-[14%]
              h-[70%] w-[70%] rotate-[15deg]
              rounded-t-[40%] bg-[#F0EDFC]
            "
          />

          <img
            src={Laptop}
            alt="آکادمی کدنویسی بحر"
            className="
              relative z-[1] aspect-[493/540] w-full
              rounded-t-[35%] rounded-b-[7px]
              object-cover
              shadow-[0_0px_30px_rgba(181,166,232,1)]
            "
          />

          <img
            src={StarIcon}
            alt=""
            className="
              absolute z-20 -top-7 right-[5%] w-8
              lg:-top-8 lg:w-[60px]

              min-[1440px]:w-[clamp(65px,calc(65px+(100vw-1440px)*0.05),90px)]
            "
          />

          <img
            src={StarIcon}
            alt=""
            className="
              absolute z-20 -top-7 left-[5%] w-7
              lg:-top-8 lg:w-[50px]

              min-[1440px]:w-[clamp(55px,calc(55px+(100vw-1440px)*0.05),80px)]
            "
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
