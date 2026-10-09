import Avatar from "../../assets/icon/Avatar1.png";
import Avatar2 from "../../assets/icon/Avatar2.png";
import Laptop from "../../assets/images/LapTop.png"
const Hero = () => {
  return (
    <div>
      <div
        className="w-[510px] h-[540px]  flex
       items-center flex-wrap translate-x-110 translate-y-40"
      >
        <div className="w-[210px] h-[40px] flex items-center   -translate-x-17 translate-y-2 justify-center">
          <p className="text-1xl  font-medium">آموزش مدرن</p>
          <span className="text-[#6246DF] font-medium ">پیشرفت </span>
          <p className="text-1xl  font-medium">سریع</p>
        </div>
        <div className="w-[410px] h-[90px] flex items-center -translate-x-17 -translate-y-5">
          <h1 className="text-5xl  font-bold ">آکادمی کد نویسی </h1>
          <span className="text-[#6246DF] text-5xl font-bold ">بحر</span>
        </div>
        <div className="w-[300px] h-[110px] flex items-center  justify-center -translate-x-17 -translate-y-7">
          <p className="text-1xl leading-7 text-[#707070] --font-main: ">
            آکادمی آموزش تخصصی برنامه نویسی بحر از کودکان تا بزرگسال لورم ایپسوم
            متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان
            گرافیک است
          </p>
        </div>
        <div className="w-[400px] h-[50px]  flex items-center gap-x-6  justify-center -translate-x-16 -translate-y-3">
          <div className="w-[190px] h-[45px] text-[#FCFCFC] font-bold bg-[#6246DF] rounded-3xl flex items-center  border justify-center shadow-[0_0px_30px_rgba(181,166,232,1)] cursor-pointer ">
            یاد گیریت رو شروع کن!
          </div>
          <div className="w-[190px] h-[45px] text-[#6246DF]   rounded-3xl flex items-center  border-2 border-[#6246DF] justify-center shadow-[0_0px_30px_rgba(181,166,232,1)]  cursor-pointer">
            مشهاده دوره ها
          </div>
        </div>
        <div className="w-[300px] h-[105px]  flex  items-center gap-y-6  justify-center -translate-x-17 -translate-y-3">
          <div className="w-[300px] shrink-0 h-[50px]  flex  items-center justify-center -translate-y-6  -translate-x-38 ">
            <div className="w-[110px] shrink-0 h-[38px]  flex  items-center justify-center -translate-x-1 -translate-y-1">
              <img src={Avatar} className="w-[110px] h-auto" />
            </div>
            <span className=" text-1xl  font-bold w-[50px] h-[50px]  flex items-center justify-center -translate-x-1 -translate-y-2">
              {" "}
              +100
            </span>
            <p className=" text-1xl  font-medium w-[173px] h-[40px]   flex items-center justify-center -translate-x-1 -translate-y-2">
              دانشجوفعال در دوره
            </p>
          </div>
          <div className="w-[300px] shrink-0 h-[50px]  flex  items-center justify-center translate-y-6 translate-x-38">
            <div className="w-[110px] shrink-0 h-[38px]  flex  items-center justify-center -translate-x-1 -translate-y-0.5">
              <img src={Avatar2} className="w-[110px] h-auto" />
            </div>
            <span className=" text-1xl  font-bold w-[50px] h-[50px]  flex items-center justify-center -translate-x-1 -translate-y-1">
              {" "}
              +50
            </span>
            <p className=" text-1xl  font-medium w-[173px] h-[40px]   flex items-center justify-center -translate-x-1 -translate-y-1">
              اساتیدبرتردرجهان
            </p>
          </div>
        </div>
      </div>

      <div
        className="w-[499px] h-[522px]  flex 
        items-center flex-wrap -translate-x-60 -translate-y-89"
      >
        <div className="w-[404px] h-[382px]  bg-[#F0EDFC] -translate-x-45 translate-y-19 -rotate-22 rounded-t-[170px]"></div>
      
        <div className="w-[404px] h-[382px]  bg-[#F0EDFC] translate-x-22 -translate-y-76 rotate-22 rounded-t-[170px] "></div>
        <div className="w-[493px] h-[490px] -translate-y-183 -translate-x-0.5 ">
           <img src={Laptop} className="w-[493px] h-auto rounded-t-[170px] rounded-b-[7px] shadow-[0_0px_30px_rgba(181,166,232,1)]" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
