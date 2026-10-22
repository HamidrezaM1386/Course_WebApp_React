import React from "react";
import greenTickIcon from "../../assets/icon/dashboard/greenCircleTick.svg";
import redTickIcon from "../../assets/icon/dashboard/redCircleTick.svg";
import purpleHeartIcon from "../../assets/icon/dashboard/purpleHeart.svg";

const DashboardHome = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full h-full">
      {/* righ section */}
      <div className="bg-default-light rounded-3xl p-6 shadow-sm flex flex-col flex-1">
        {/* profile section */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex flex-col items-center gap-4.5">
            <div className="w-27.5 h-27.5 rounded-full bg-warning overflow-hidden border-10 border-purple-primary shadow-lg">
              {/* profile picture */}
              <div className="w-full h-full bg-warning flex items-center justify-center text-default-light font-[DanaNumberBold] text-2xl">
                ب
              </div>
            </div>
            <h2 className="text-xl font-[DanaNumberBold] text-default-black mb-6">
              باقر
            </h2>
          </div>

          {/* circles */}
          <div className="flex justify-between w-full px-4 text-center">
            <div className="flex flex-col items-center gap-6 font-[DanaNumberBold]">
              <span className="text-[14px] text-purple-secondary">پروفایل</span>
              <div className="w-25 h-25 rounded-full border-4 border-success flex items-center justify-center text-purple-primary">
                50%
              </div>
            </div>
            <div className="flex flex-col items-center gap-6 font-[DanaNumberBold]">
              <span className="text-[14px] text-purple-secondary">
                اطلاعات شخصی
              </span>
              <div className="w-25 h-25 rounded-full border-4 border-error flex items-center justify-center text-purple-primary">
                50%
              </div>
            </div>
            <div className="flex flex-col items-center gap-6 font-[DanaNumberBold]">
              <span className="text-[14px] text-purple-secondary">
                پرداختی ها
              </span>
              <div className="w-25 h-25 rounded-full border-4 border-purple-primary-hover flex items-center justify-center text-purple-primary">
                50%
              </div>
            </div>
          </div>

          {/* activity */}
          <div className="flex flex-col gap-4 w-full mt-auto pt-14">
            <div className="flex justify-between items-center font-[DanaNumberBold]">
              <h3>فعالیت های شما</h3>
              <span className="text-xs text-purple-secondary cursor-pointer">
                اطلاعات بیشتر
              </span>
            </div>

            <div className="h-18.5 border border-border-activity-box rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-4.5 text-sm">
                <img src={greenTickIcon} alt="greenTickIcon" />
                <div>
                  <div>
                    این ماه <span> 3 دوره </span>خریدید!
                  </div>
                  <div>
                    این ماه <span> 3 دوره </span>خریدید!
                  </div>
                </div>
              </div>
            </div>
            <div className="h-18.5 border border-border-activity-box rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-4.5 text-sm">
                <img src={redTickIcon} alt="redTickIcon" />
                <div>
                  <div>
                    هنوز <span> 2 تا </span>از دوره های خود را مشاهده نکردید!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* left section */}
      <div className="flex flex-col gap-6 flex-1">
        {/* reserved courses */}
        <div className="bg-default-light rounded-2xl p-6 shadow-sm h-full">
          <h3 className="text-purple-secondary font-[DanaNumberBold] text-[20px] mb-4">
            دوره های رزرو شده
          </h3>
          {/* cards */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between p-2">
              <div className="text-right flex items-center gap-4">
                <div className="w-39 h-17.5 bg-gray-300 rounded-lg"></div>
                <div className="flex flex-col gap-1">
                  <p className="text-purple-secondary font-[DanaNumberBold]">
                    فیگما
                  </p>
                  <p className="text-xs text-secondary-black">محسن اسفندیاری</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3.5">
                <img src={purpleHeartIcon} alt="purpleHeartIcon" />
                <span className="text-[10px] text-purple-secondary cursor-pointer">
                  اطلاعات بیشتر
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between p-2">
              <div className="text-right flex items-center gap-4">
                <div className="w-39 h-17.5 bg-gray-300 rounded-lg"></div>
                <div className="flex flex-col gap-1">
                  <p className="text-purple-secondary font-[DanaNumberBold]">
                    فیگما
                  </p>
                  <p className="text-xs text-secondary-black">محسن اسفندیاری</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3.5">
                <img src={purpleHeartIcon} alt="purpleHeartIcon" />
                <span className="text-[10px] text-purple-secondary cursor-pointer">
                  اطلاعات بیشتر
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* favorite blogs */}
        <div className="bg-default-light rounded-2xl p-6 shadow-sm h-full">
          <h3 className="text-purple-secondary   font-[DanaNumberBold] text-[20px] mb-4">
            بلاگ های موردعلاقه
          </h3>
          {/* cards */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between p-2">
              <div className="text-right flex items-center gap-4">
                <div className="w-39 h-17.5 bg-gray-300 rounded-lg"></div>
                <div className="flex flex-col gap-1">
                  <p className="text-purple-secondary font-[DanaNumberBold]">
                    فیگما
                  </p>
                  <p className="text-xs text-secondary-black">محسن اسفندیاری</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3.5">
                <img src={purpleHeartIcon} alt="purpleHeartIcon" />
                <span className="text-[10px] text-purple-secondary cursor-pointer">
                  اطلاعات بیشتر
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between p-2">
              <div className="text-right flex items-center gap-4">
                <div className="w-39 h-17.5 bg-gray-300 rounded-lg"></div>
                <div className="flex flex-col gap-1">
                  <p className="text-purple-secondary font-[DanaNumberBold]">
                    فیگما
                  </p>
                  <p className="text-xs text-secondary-black">محسن اسفندیاری</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3.5">
                <img src={purpleHeartIcon} alt="purpleHeartIcon" />
                <span className="text-[10px] text-purple-secondary cursor-pointer">
                  اطلاعات بیشتر
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
