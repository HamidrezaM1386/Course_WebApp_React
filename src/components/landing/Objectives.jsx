import Star4Icon from "../../assets/icon/landing/Star4Icon.png";
import TopBahr from "../../assets/icon/landing/TopBahrIcon.png";
import FleshIcon from "../../assets/icon/landing/FleshIcon.png";
import Navar2Icon from "../../assets/icon/landing/Navar2Icon.png";
import imgone from "../../assets/icon/landing/imgone.png";
import imgtwo from "../../assets/icon/landing/imgtwo.png";
import imgthree from "../../assets/icon/landing/imgthree.png";
import imgfour from "../../assets/icon/landing/imgfour.png";
import Vector from "../../assets/icon/landing/Vector.png"

const goals = [
  {
    title: "استعدادیابی",
    text: "یافتن رگه های علاقه و استعداد در دوره های پایلوت استعدادیابی صرف نظر از سن، رشته تحصیلی، جغرافیا و جنسیت و ...",
    img: imgone,

  },
  {
    title: "آموزش‌های تخصصی",
    text: "کارگاه های تخصصی و تکمیلی برای کار با پلتفرم های بازاری مورد اقبال و برگزاری تورنمنت های تیمی رقابتی برای تقویت روحیه کار تیمی و ...",
    img: imgtwo,


  },
  {
    title: "آماده سازی برای بازار کار",
    text: "جلسات تنظیم CV برای ساخت و اشتراک رزومه فنی در بسترهای داخلی و بین المللی کاریابی و آماده سازی برای شرکت ها",
    img: imgthree,
 

  },
  {
    title: "راهنمایی و ایجاد انگیزه",
    text: "آشنایی با پشته ای تکنولوژیک از زبان های کدنویسی با نگاهی عمل محور برای تحریک ذهنیت خلاق در طول فرآیند آموزش",
    img: imgfour,

  },
];

function ObjectivesCard({ goal }) {
  const { title, text, img }= goal;

  return (
    <div className="relative flex h-[230px] w-full max-w-full flex-col rounded-[45px] border border-purple-primary bg-default-light p-6 shadow-[0_6px_24px_rgba(91,69,214,0.12)] lg:h-auto lg:w-full lg:aspect-square lg:max-w-[230px] lg:flex-1  lg:p-4">
      <h3 className="mb-2 text-center text-base font-bold text-purple-primary">
        {title}
      </h3>
      <p className="mb-2 text-center  text-xs leading-6 text-default-black lg:line-clamp-4">
        {text}
      </p>
      {img && (
        <img
          src={img}
          alt=""
          aria-hidden="true"
          className="mr-auto mt-auto h-14 w-auto object-contain"
        />
      )}

    </div>
  );
}

export default function Objectives() {
  return (
    <div className=" overflow-x-clip">
      <section dir="rtl" className=" relative mx-auto  max-w-[1500px] px-6 pt-0 -mt-[300px] lg:-mt-[790px]  lg:pl-28 lg:pr-44 translate-x-4 ">
        <div className=" relative mx-auto mb-14 w-fit text-center">
          <h2 className="text-xl font-extrabold text-default-black lg:text-3xl">
            اهداف ما در آکادمی
          </h2>

          <img
            src={Navar2Icon}
            alt=""
            aria-hidden="true"
            className="mx-auto mt-3 w-28"
          />
          <img
            src={Star4Icon}
            alt=""
            aria-hidden="true"
            className=" absolute -right-10 -top-6 w-6"
          />
          <img
            src={TopBahr}
            alt=""
            aria-hidden="true"
            className=" absolute -left-10 -top-6 w-8"
          />

          <img
            src={FleshIcon}
            alt=""
            aria-hidden="true"
            className=" absolute -left-10 top-full hidden w-8 lg:block"
          />
        </div>
        <div className=" relative  flex flex-col items-center gap-16 lg:flex-row lg:items-stretch lg:gap-7 ">
          <img 
          src={Vector}
          alt=""
           aria-hidden="true"
           className=" pointer-events-none absolute left-1/2 top-1/2 z-0  max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 h-auto w-[1150px] object-fill lg:h-auto lg:w-[130%] lg:rotate-0 lg:object-contain "/>
          {goals.map((goal) => (
            <ObjectivesCard key={goal.id} goal={goal}  />
          ))}
        </div>
      </section>
    </div>
  );
}