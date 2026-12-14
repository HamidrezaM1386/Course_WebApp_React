const FooterBottom = () => {
  return (
    <>
      <div className="w-full flex items-center justify-center gap-2 flex-row">
        <div className="flex items-center justify-center gap-50 ">
          
          <div className="flex items-start flex-col gap-3">
            <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
              لینک شبکه های اجتماعی{" "}
              <span className="text-purple-primary">بحر</span>
            </p>
            <div className="w-44 flex items-start flex-row gap-5">
              <img
                src="src/assets/icon/footer/youtube.svg"
                alt=""
                className=" h-7 cursor-pointer"
              />
              <img
                src="src/assets/icon/footer/twitter.svg"
                alt=""
                className=" h-7 cursor-pointer"
              />
              <img
                src="src/assets/icon/footer/telegram.svg"
                alt=""
                className="h-7 cursor-pointer"
              />
              <img
                src="src/assets/icon/footer/instagram.svg"
                alt=""
                className="h-7 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-start flex-col gap-3">
            <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
              آدرس <span className="text-purple-primary">شرکت</span>
            </p>
            <p className="text-default-black lg:text-[16px] md:text-sm sm:text-sm font-bold flex items-center flex-row gap-1">
              <img
                src="src/assets/icon/footer/Location.svg"
                alt=""
                className="w-5 h-5"
              />
              مازندران ، ساری ، بهترین مکان برای ...
            </p>
          </div>

          <div className="flex items-start flex-col gap-3 pt-7">
            <p className="text-default-black lg:text-2xl md:text-md sm:text-sm font-bold">
              ارتباط با <span className="text-purple-primary">ما</span>
            </p>
            <p className="text-default-black lg:text-[16px] md:text-sm sm:text-sm font-bold flex items-center flex-row gap-1">
              <img src="src/assets/icon/footer/Call.svg" alt="" className="w-5 h-5"/>
              09115565987
            </p>
            <p className="text-default-black lg:text-[16px] md:text-sm sm:text-sm font-bold flex items-center flex-row gap-1">
              <img src="src/assets/icon/footer/Message.svg" alt="" className="w-5 h-5"/>
              example@gmail.com
            </p>

          </div>
        </div>

        <div className="flex items-center justify-center gap-50"></div>
      </div>
    </>
  );
};

export default FooterBottom;
