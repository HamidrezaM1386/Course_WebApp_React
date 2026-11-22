import NavarServices from "../../assets/icon/landing/NavarServices.png";
import Star2Icon from "../../assets/icon/landing/Star2Icon.png";
import MadrakIcon from "../../assets/icon/landing/MadrakIcon.png";
import AdminIcon from "../../assets/icon/landing/AdminIcon.png";
import BackBagIcon from "../../assets/icon/landing/BackBagICon.png";
import ExamIcon from "../../assets/icon/landing/ExamIcon.png";
import Star3ICon from "../../assets/icon/landing/Star3Icon.png";
import SnakeICon from "../../assets/icon/landing/SnakeIcon.png";
const Services = () => {
  return (
    <section
      dir="rtl"
      className=" w-full relative h-auto 
        overflow-x-clip pt-24 md:pt-28 lg:pt-32 translate-y-100 "
    >
      <div
        className=" relative bottom-200 mx-auto w-full flex max-w-7xl  px-10 py-10 items-center justify-center
       "
      >
        <div className="relative mx-auto w-full max-w-[1062px] h-[clamp(100px,20vw,250px)]">
        <img 
             src={SnakeICon}
            alt="" 
            className="pointer-events-none absolute -top-[22%] -right-[12%] w-[4%] min-w-[10px] hidden min-[1340px]:block " 
           /> 
          <div className="  bg-light-gray absolute  inset-0   rounded-[clamp(16px,4.7vw,50px)]  -rotate-[5deg]  h-[clamp(100px,20vw,250px)]"></div>

          <div className="bg-purple-primary absolute  inset-0   rounded-[clamp(16px,4.7vw,50px)] opacity-85 h-[clamp(100px,20vw,250px)] ">
            <p
              className="text-3xl font-bold text-default-light  
             h-[clamp(10px,2vw,20px)] leading-8 absolute right-[5%] top-[20%] whitespace-nowrap text-[clamp(13px,2.6vw,28px)] max-md:top-9 max-md:right-8
            "
            >
              خدماتی که ما در طی دوره ها به شما ارائه میدیم
            </p>
            <img
              src={NavarServices}
              alt=""
              className=" absolute  right-[5%] top-[8%] w-[clamp(40px,5vw,70px)] max-md:top-6 max-md:right-8"
            />
            <img
              src={Star2Icon}
              alt=""
              className=" absolute right-[93%] top-[22%] w-[clamp(10px,2vw,18px)]"
            />
          </div>
        </div>
      </div>
      <div className=" relative bottom-170 z-10 mx-auto w-full max-w-7xl px-10 -mt-[calc(168px_+_clamp(40px,6vw,90px))] max-md:-mt-36 ">
        <div className="mx-auto relative flex justify-between w-full max-w-[1062px] gap-[clamp(8px,2vw,24px)] px-[3%] max-md:flex-col max-md:items-center max-md:gap-6 max-md:px-0">
           <img
             src={Star3ICon} 
             alt="" 
             className=" pointer-events-none absolute  bottom-[25%] -left-[10%] min-w-[10px] w-[4%] hidden min-[1340px]:block  "
           /> 
          <div className="w-[20%]  rounded-[clamp(16px,3vw,36px)] bg-default-light p-[clamp(10px,2vw,28px)] shadow-[0_0_25px_rgba(150,130,255,0.25)] max-md:w-[202px] max-md:flex-none max-md:rounded-[2.5rem] max-md:p-7">
            <img
              src={MadrakIcon}
              alt=""
              className="mb-[clamp(6px,1vw,14px)] w-[clamp(20px,3vw,36px)] max-md:w-10"
            />
            <h3 className="mb-1 text-[clamp(11px,1.5vw,18px)] font-bold text-purple-primary max-md:text-xl">
              مدرک معتبر
            </h3>
            <p className="text-[clamp(8px,1.1vw,13px)] leading-[1.8] text-default-black max-md:text-sm">
              با مدرک ما به راحتی میتوانید همه ما استخدام بشید
            </p>
          </div>
          <div className="w-[20%]  rounded-[clamp(16px,3vw,36px)] bg-default-light p-[clamp(10px,2vw,28px)] shadow-[0_0_25px_rgba(150,130,255,0.25)] max-md:w-[202px] max-md:flex-none max-md:rounded-[2.5rem] max-md:p-7">
            {" "}
            <img
              src={ExamIcon}
              alt=""
              className="mb-[clamp(6px,1vw,14px)] w-[clamp(20px,3vw,36px)] max-md:w-10"
            />
            <h3 className="mb-1 text-[clamp(11px,1.5vw,18px)] font-bold text-purple-primary max-md:text-xl">
              آزمون ها{" "}
            </h3>
            <p className="text-[clamp(8px,1.1vw,13px)] leading-[1.8] text-default-black max-md:text-sm">
              با آزمون های تعیین سطح شما میتوانید سطح دانش خودتون رو بسنجید{" "}
            </p>
          </div>
          <div className="w-[20%]  rounded-[clamp(16px,3vw,36px)] bg-default-light p-[clamp(10px,2vw,28px)] shadow-[0_0_25px_rgba(150,130,255,0.25)] max-md:w-[202px] max-md:flex-none max-md:rounded-[2.5rem] max-md:p-7">
            {" "}
            <img
              src={AdminIcon}
              alt=""
              className="mb-[clamp(6px,1vw,14px)] w-[clamp(20px,3vw,36px)] max-md:w-10"
            />
            <h3 className="mb-1 text-[clamp(11px,1.5vw,18px)] font-bold text-purple-primary max-md:text-xl">
              مشاور ۲۴ ساعته{" "}
            </h3>
            <p className="text-[clamp(8px,1.1vw,13px)] leading-[1.8] text-default-black max-md:text-sm">
              مشاورین ما ۲۴ ساعته جوابگو سوال های شما هستند{" "}
            </p>
          </div>
          <div className="w-[20%]  rounded-[clamp(16px,3vw,36px)] bg-default-light p-[clamp(10px,2vw,28px)] shadow-[0_0_25px_rgba(150,130,255,0.25)] max-md:w-[202px] max-md:flex-none max-md:rounded-[2.5rem] max-md:p-7">
            {" "}
            <img
              src={BackBagIcon}
              alt=""
              className="mb-[clamp(6px,1vw,14px)] w-[clamp(20px,3vw,36px)] max-md:w-10"
            />
            <h3 className="mb-1 text-[clamp(11px,1.5vw,18px)] font-bold text-purple-primary max-md:text-xl">
              فرصت های شغلی{" "}
            </h3>
            <p className="text-[clamp(8px,1.1vw,13px)] leading-[1.8] text-default-black max-md:text-sm">
              با توجه به سطح توانایی شما فرصت های شغلی به شما پیشنهاد داده
              میشه{" "}
            </p>
          </div>
        </div>
        <div></div>
        <div></div>
      </div>
    </section>
  );
};

export default Services;
