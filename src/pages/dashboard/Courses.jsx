import React from "react";
import arrowDownIcon from "../../assets/icon/dashboard/arrowDown.svg";
import filterIcon from "../../assets/icon/dashboard/filter.svg";
import reactCourseIcon from "../../assets/icon/dashboard/reactCourse.svg";
import eyeIcon from "../../assets/icon/dashboard/eye.svg";

const Courses = () => {
  const coursesData = [
    {
      id: 1,
      name: " ری اکت جی اس ",
      teacher: " محسن اسفندیاری ",
      startDate: " 25 اردیبهشت 1403 ",
      price: "1,800,000" + " تومان ",
      paymentStatus: "تایید شده",
      tag: "React",
    },
    {
      id: 2,
      name: " ری اکت جی اس ",
      teacher: " محسن اسفندیاری ",
      startDate: " 25 اردیبهشت 1403 ",
      price: "1,800,000" + " تومان ",
      paymentStatus: "تایید نشده",
      tag: "React",
    },
  ];
  return (
    <div className="flex flex-col gap-6 w-full p-4">
      {/* filter */}
      <div className="h-17.5 bg-default-light rounded-[10px] p-6 shadow-sm flex flex-col lg:flex-row justify-between items-center gap-4 border border-gray-gray100">
        {/* menu */}
        <div className="flex items-center gap-9 text-purple-secondary">
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> فیلتر
          </button>
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> دسته بندی
          </button>
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> تاریخ خرید
          </button>
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> وضعیت پرداخت
          </button>
        </div>
        <button>
          <img src={filterIcon} alt="filterIcon" />
        </button>
      </div>

      {/* courses table */}
      <div className="bg-default-light rounded-2xl shadow-sm border border-gray-gray100 overflow-hidden w-full">
        <div className="w-full h-full flex flex-col">
          {/* header */}
          <div className="flex items-center justify-around py-4 px-6 bg-gray-gray100 text-default-black text-sm text-center">
            <div>#</div>
            <div> نام دوره </div>
            <div> استاد دوره </div>
            <div> شروع دوره </div>
            <div> قیمت دوره </div>
            <div> وضعیت پرداختی </div>
          </div>

          {/* content */}
          <div className="flex flex-col divide-y divide-gray-gray100">
            {coursesData.map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between py-4 px-6"
              >
                <div className="flex justify-center rounded-full overflow-hidden">
                  <img src={reactCourseIcon} alt="reactCourseIcon" />
                </div>
                <div className="text-center text-secondary-black">
                  {course.name}
                </div>
                <div className="text-center text-secondary-black text-sm">
                  {course.teacher}
                </div>
                <div className="text-center text-secondary-black text-sm">
                  {course.startDate}
                </div>
                <div className="text-center text-secondary-black">
                  {course.price}
                </div>
                <div className="flex justify-center items-center w-22.5 h-7">
                  <span
                    className={`w-full h-full py-0.5 rounded-xl text-sm font[DanaNumberBold] border-2 whitespace-nowrap text-center ${course.paymentStatus === "تایید شده" ? "border-success text-success hover:bg-success-bg transition-colors" : "border-error text-error hover:bg-error-bg transition-colors"}`}
                  >
                    {course.paymentStatus}
                  </span>
                </div>
                <div className="flex justify-center items-center">
                  <button className="p-2 hover:bg-gray-gray100 rounded-full transition-colors cursor-pointer flex justify-center items-center">
                    <img src={eyeIcon} alt="eyeIcon" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
