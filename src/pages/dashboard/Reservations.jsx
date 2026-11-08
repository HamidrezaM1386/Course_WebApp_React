import React from "react";
import arrowDownIcon from "../../assets/icon/dashboard/arrowDown.svg";
import filterIcon from "../../assets/icon/dashboard/filter.svg";
import reactCourseIcon from "../../assets/icon/dashboard/reactCourse.svg";
import eyeIcon from "../../assets/icon/dashboard/eye.svg";
import purpleHeartIcon from "../../assets/icon/dashboard/purpleHeart.svg";

const Reservations = () => {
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
      <div className="h-17.5 bg-default-light rounded-[10px] px-6 py-4 shadow-sm flex flex-col lg:flex-row justify-start items-center gap-12 border border-gray-gray100">
        {/* menu */}
        <button className="p-2 hover:bg-gray-gray100 rounded-lg transition-colors cursor-pointer">
          <img src={filterIcon} alt="filterIcon" />
        </button>
        <div className="flex items-center gap-9 text-purple-secondary">
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> فیلتر
          </button>
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> مورد علاقه ها
          </button>
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> تایید شده ها
          </button>
          <button className="flex items-center gap-3 hover:opacity-80 transition-colors cursor-pointer">
            <img src={arrowDownIcon} alt="arrowDownIcon" /> تاریخ رزرو
          </button>
        </div>
      </div>

      {/* courses table */}
      <div className="bg-default-light rounded-2xl shadow-sm border border-gray-gray100 overflow-hidden w-full">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-center">
            {/* header */}
            <thead className="bg-gray-gray100 text-default-black text-sm">
              <tr className="font-medium">
                <th className="py-4 px-2">#</th>
                <th className="py-4 px-2"> نام دوره </th>
                <th className="py-4 px-2"> استاد دوره </th>
                <th className="py-4 px-2"> شروع دوره </th>
                <th className="py-4 px-2"> قیمت دوره </th>
                <th className="py-4 px-2"> وضعیت پرداختی </th>
                <th className="py-4 px-2"></th>
              </tr>
            </thead>

            {/* body */}
            <tbody className="divide-y divide-gray-gray100">
              {coursesData.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-gray-gray100 transition-colors"
                >
                  <td className="py-4 px-2 flex justify-center">
                    <img src={reactCourseIcon} alt="reactCourseIcon" />
                  </td>
                  <td className="py-4 px-2 text-secondary-black">
                    {course.name}
                  </td>
                  <td className="py-4 px-2 text-secondary-black text-sm">
                    {course.teacher}
                  </td>
                  <td className="py-4 px-2 text-secondary-black text-sm">
                    {course.startDate}
                  </td>
                  <td className="py-4 px-2 text-secondary-black">
                    {course.price}
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-center">
                      <span
                        className={`w-22.5 h-7 py-0.5 rounded-xl text-sm font-[DanaNumberBold] border-2 whitespace-nowrap text-center ${course.paymentStatus === "تایید شده" ? "border-success text-success hover:bg-success-bg transition-colors" : "border-error text-error hover:bg-error-bg transition-colors"}`}
                      >
                        {course.paymentStatus}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex items-center justify-center gap-4">
                      <button className="hover:bg-gray-gray100 rounded-full transition-colors cursor-pointer w-5.5 h-5.5">
                        <img
                          src={purpleHeartIcon}
                          alt="purpleHeartIcon"
                          className="w-full h-full"
                        />
                      </button>
                      <button className="hover:bg-gray-gray100 rounded-full transition-colors cursor-pointer">
                        <img src={eyeIcon} alt="eyeIcon" className="pt-2" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
