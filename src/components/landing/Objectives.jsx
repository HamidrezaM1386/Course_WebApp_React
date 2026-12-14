import Star4Icon from "../../assets/icon/landing/Star4Icon.png";
import TopBahr from "../../assets/icon/landing/TopBahrIcon.png";
import FleshIcon from "../../assets/icon/landing/FleshIcon.png";
import Navar2Icon from "../../assets/icon/landing/Navar2Icon.png";
import imgone from "../../assets/icon/landing/imgone.png";
import imgtwo from "../../assets/icon/landing/imgtwo.png";
import imgthree from "../../assets/icon/landing/imgthree.png";
import imgfour from "../../assets/icon/landing/imgfour.png";
import Vector from "../../assets/icon/landing/Vector.png";
import { T, useLanguageSwitcher } from "@magic-translate/react";

const goals = [
  {
    id: 1,
    title: "استعدادیابی",
    text: "یافتن رگه های علاقه و استعداد در دوره های پایلوت استعدادیابی صرف نظر از سن، رشته تحصیلی، جغرافیا و جنسیت و ...",
    img: imgone,
  },
  {
    id: 2,
    title: "آموزش‌های تخصصی",
    text: "کارگاه های تخصصی و تکمیلی برای کار با پلتفرم های بازاری مورد اقبال و برگزاری تورنمنت های تیمی رقابتی برای تقویت روحیه کار تیمی و ...",
    img: imgtwo,
  },
  {
    id: 3,
    title: "آماده سازی برای بازار کار",
    text: "جلسات تنظیم CV برای ساخت و اشتراک رزومه فنی در بسترهای داخلی و بین المللی کاریابی و آماده سازی برای شرکت ها",
    img: imgthree,
  },
  {
    id: 4,
    title: "راهنمایی و ایجاد انگیزه",
    text: "آشنایی با پشته ای تکنولوژیک از زبان های کدنویسی با نگاهی عمل محور برای تحریک ذهنیت خلاق در طول فرآیند آموزش",
    img: imgfour,
  },
];

function ObjectivesCard({ goal }) {
  const { title, text, img } = goal;

  return (
    <div
      className="
        relative z-10 flex
        aspect-square w-full
        max-w-[320px]
        mx-auto
        min-w-0
        flex-col
        rounded-[28px]
        border border-purple-primary
        bg-default-light
        p-[clamp(16px,5vw,28px)]
        shadow-[0_6px_24px_rgba(91,69,214,0.12)]

        lg:mx-0
        lg:max-w-none
        lg:p-[clamp(16px,1.7vw,32px)]
        lg:rounded-[clamp(28px,2.5vw,48px)]

        min-[1440px]:p-[clamp(24px,1.7vw,34px)]
      "
    >
      <h3
        className="
          mb-2 text-center
          text-[clamp(14px,4vw,18px)]
          font-bold text-purple-primary

          lg:mb-[clamp(10px,1vw,20px)]
          lg:text-[clamp(17px,1.15vw,23px)]
        "
      >
        <T>{title}</T>
      </h3>

      <p
        className="
          mb-2 text-center
          text-[clamp(11px,3vw,14px)]
          leading-[1.9]
          text-default-black
          line-clamp-4

          lg:mb-3
          lg:text-[clamp(12px,0.85vw,17px)]
          lg:leading-[2]
        "
      >
        <T>{text}</T>
      </p>

      {img && (
        <img
          src={img}
          alt=""
          aria-hidden="true"
          className="
            mr-auto mt-auto
            h-[clamp(42px,13vw,65px)]
            w-auto
            max-w-[35%]
            object-contain

            lg:h-[clamp(56px,5vw,95px)]
          "
        />
      )}
    </div>
  );
}

export default function Objectives() {
  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  return (
    <div className="w-full overflow-x-clip -translate-y-50">
      <section
        dir={isRtl ? "rtl" : "ltr"}
        className="
          relative mx-auto w-full
          max-w-[2000px]
          px-6 pt-0
          lg:px-[clamp(100px,8vw,160px)]
          min-[1440px]:px-[clamp(160px,10vw,220px)]
        "
      >
        {/* TITLE */}

        <div
          className="
            relative mx-auto mb-14
            w-fit text-center
            lg:mb-[clamp(56px,5vw,90px)]
          "
        >
          <h2
            className="
            font-[KalamehNumberBold]
              text-xl font-extrabold
              text-default-black
              lg:text-[clamp(30px,2.2vw,42px)]
            "
          >
            <T>اهداف ما در آکادمی</T>
          </h2>
          <img
            src={Navar2Icon}
            alt=""
            aria-hidden="true"
            className="
              mx-auto mt-3 w-28
              lg:mt-5
              lg:w-[clamp(112px,9vw,170px)]
            "
          />

          <img
            src={Star4Icon}
            alt=""
            aria-hidden="true"
            className={`
              absolute -top-6 w-6
              lg:-top-8 lg:w-[clamp(24px,2vw,38px)]
              ${isRtl ? "-right-10 lg:-right-14" : "-left-10 lg:-left-14"}
            `}
          />

          <img
            src={TopBahr}
            alt=""
            aria-hidden="true"
            className={`
  absolute -top-6 w-8
  lg:-top-8 lg:w-[clamp(32px,2.5vw,48px)]
  ${isRtl ? "-left-10 lg:-left-14" : "-right-10 lg:-right-14 rotate-90"}
`}
          />

          <img
            src={FleshIcon}
            alt=""
            aria-hidden="true"
            className={`
              absolute top-full hidden w-8 lg:block
              lg:w-[clamp(32px,2.5vw,48px)]
              ${isRtl ? "-left-10" : "-right-10 scale-x-[-1]"}
            `}
          />
        </div>

        {/* CARDS + BACKGROUND VECTOR */}

        <div
          className="
            relative grid
            grid-cols-1
            items-stretch
            gap-16
            lg:grid-cols-4
            lg:gap-[clamp(24px,2vw,38px)]
            min-[1440px]:gap-[clamp(28px,2vw,42px)]
          "
        >
          <img
            src={Vector}
            alt=""
            aria-hidden="true"
            className="
              pointer-events-none absolute
              left-1/2 top-1/2 z-0
              max-w-none
              -translate-x-1/2
              -translate-y-1/2
              -rotate-90
              h-auto w-[1150px]
              object-fill
              lg:w-screen
              lg:max-w-none
              lg:rotate-0
              lg:object-fill
              min-[1440px]:w-screen
              min-[1600px]:w-screen
              min-[1800px]:w-screen
            "
          />

          {goals.map((goal) => (
            <ObjectivesCard key={goal.id} goal={goal} />
          ))}
        </div>
      </section>
    </div>
  );
}
