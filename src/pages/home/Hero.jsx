import Avatar from "../../assets/icon/landing/Avatar1.png";
import Avatar2 from "../../assets/icon/landing/Avatar2.png";
import Laptop from "../../assets/images/LapTop.png";
import TopBahr from "../../assets/icon/landing/TopBahrIcon.png";
import StarIcon from "../../assets/icon/landing/StarIcon.png";
import stIcon from "../../assets/icon/landing/1stIcon.png";
import CupIcon from "../../assets/icon/landing/CupIcon.png";

const Hero = () => {
  return (
    <section
      dir="rtl"
      className="w-full overflow-hidden pt-24 md:pt-28 lg:pt-32"
    >
      <div
        className="mx-auto flex max-w-7xl flex-col items-center gap-10
px-4 py-10 md:flex-row md:justify-between md:gap-4 md:px-6
lg:gap-10 lg:px-12 lg:py-16 xl:px-20"
      >
        <div
          className="relative z-10 flex w-full flex-col items-center text-center
     md:w-1/2 md:items-start md:text-start"
        >
          <p className="text-sm font-medium sm:text-base md:text-sm lg:text-lg">
            آموزش مدرن <span className="text-[#6246DF]"> پیشرفت </span>سریع 
          </p>
          <div className="relative mt-3 lg:mt-5">
            <img
              src={TopBahr}
              alt=""
              className="absolute -left-6 -top-6 w-7 md:-left-8
                md:-top-7 md:w-9 lg:-top-9 lg:w-[70px]"
            />

            <h1 className="text-4xl font-bold md:text-3xl lg:text-5xl xl:text-6xl">
              آکادمی کدنویسی <span className="text-[#6246DF]">بحر </span>
            </h1>
          </div>
          <p
            className="mt-5 max-w-sm text-sm leading-7 text-[#707070] sm:max-w-md md:max-w-xs lg:mt-7 lg:max-w-md lg:text-base
            lg:leading-8 xl:max-w-lg"
          >
            آکادمی آموزش تخصصی برنامه نویسی بحر از کودکان تا بزرگسال لورم ایپسوم
            متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان
            گرافیک است
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 md:flex-row md:gap-3 lg:mt-10 lg:gap-6">
            <button
              type="button"
              className="flex h-12 w-56 cursor-pointer items-center justify-center rounded-3xl border bg-[#6246DF]
text-sm font-medium text-[#FCFCFC] shadow-[0_0px_30px_rgba(181,166,232,1)] md:h-10 md:w-36 md:text-xs lg:h-[45px]
 lg:w-[190px] lg:text-base"
            >
              یادگیریت روشروع کن!
            </button>

            <button
              type="button"
              className="flex h-12 w-56 cursor-pointer items-center justify-center rounded-3xl border-2 border-[#6266DF]
text-sm font-medium text-[#6246DF] shadow-[0_0px_30px_rgba(181,166,232,1)] md:h-10 md:w-36 md:text-xs lg:h-[45px]
 lg:w-[190px] lg:text-base"
            >
              مشاهده دوره ها
            </button>
          </div>
          <div className="mt-8 flex flex-col items-center gap-3 md:items-start lg:mt-10 lg:gap-4">
            <div className="flex items-center gap-2 lg:gap-3">
              <img src={Avatar} alt="" className="w-20 lg:w-[110px]" />
              <span className="text-xs font-bold lg:text-lg">+100</span>
              <p className="text-xs font-medium lg:text-base">
                دانشجوفعال در دوره
              </p>
            </div>
            <div className="flex items-center gap-2 lg:gap-3">
              <img src={Avatar2} alt="" className="w-20 lg:w-[110px]" />
              <span className="text-xs font-bold lg:text-lg">+50</span>
              <p className="text-xs font-medium lg:text-base">
                اساتیدبرتردرجهان
              </p>
            </div>
          </div>
        </div>

        <div className="relative hidden w-[46%] max-w-[493px] md:block lg:w-1/2">
          <div className="absolute -left-[10%] bottom-[14%] h-[70%] w-[70%] -rotate-[15deg] rounded-t-[40%] bg-[#F0EDFC]" />
          <div className="absolute -right-[10%] top-[14%] bottom-[14%] h-[70%] w-[70%] rotate-[15deg] rounded-t-[40%] bg-[#F0EDFC]" />
          <img
            src={Laptop}
            alt="آکادمی کدنویسی بحر"
            className="relative aspect-[493/540] w-full rounded-t-[35%]
                 rounded-b-[7px] object-cover  shadow-[0_0px_30px_rgba(181,166,232,1)]"
          />
          <img
            src={StarIcon}
            alt=""
            className="absolute -top-8 right-2 w-8 lg:w-[70px]"
          />
          <img
            src={StarIcon}
            alt=""
            className="absolute -top-8 left-[8%] w-6 lg:-left-[18%] lg:w-[50px]"
          />
          <img
            src={stIcon}
            alt=""
            className="absolute -bottom-6 -right-4 w-12 lg:w-[80px]"
          />
          <img
            src={CupIcon}
            alt=""
            className="absolute -bottom-6 -left-6 w-12 lg:w-[80px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
