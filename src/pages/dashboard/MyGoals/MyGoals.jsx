import { useEffect, useState } from "react";
import * as DatePickerModule from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import toast from "react-hot-toast";

import { CalendarDays, Clock, BookOpen, Plus, Check, X } from "lucide-react";

const DatePicker = DatePickerModule.default.default;

const courses = [
  { id: 1, title: "آموزش React" },
  { id: 2, title: "آموزش JavaScript" },
  { id: 3, title: "آموزش HTML و CSS" },
  { id: 4, title: "آموزش Tailwind CSS" },
];

const MyGoals = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [description, setDescription] = useState("");

  const [plans, setPlans] = useState(() => {
    const savedPlans = localStorage.getItem("studyPlans");
    return savedPlans ? JSON.parse(savedPlans) : [];
  });

  useEffect(() => {
    localStorage.setItem("studyPlans", JSON.stringify(plans));
  }, [plans]);

  const handleUpdateStatus = (id, status) => {
    setPlans((prev) =>
      prev.map((plan) => (plan.id === id ? { ...plan, status } : plan)),
    );

    toast.success(
      status === "done"
        ? "برنامه به‌عنوان انجام‌شده ثبت شد"
        : "برنامه به‌عنوان انجام‌نشده ثبت شد",
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedDate || !selectedCourse || !startTime || !endTime) {
      toast.error("لطفاً تمام فیلدهای ضروری را تکمیل کن");
      return;
    }

    if (endTime <= startTime) {
      toast.error("ساعت پایان باید بعد از ساعت شروع باشد");
      return;
    }

    const newPlan = {
      id: Date.now(),
      course: selectedCourse,
      date: selectedDate.format("YYYY/MM/DD"),
      startTime,
      endTime,
      description,
      status: "pending",
    };

    setPlans((prev) => [...prev, newPlan]);

    setSelectedDate(null);
    setSelectedCourse("");
    setStartTime("");
    setEndTime("");
    setDescription("");

    toast.success("برنامه مطالعاتی با موفقیت ثبت شد");
  };

  return (
    <section
      dir="rtl"
      className="w-full min-h-full p-6 bg-default-light dark:bg-default-light rounded-3xl"
    >
      <h2 className="text-xl font-[DanaNumberBold] text-default-black mb-2">
        اهداف من
      </h2>

      <p className="text-sm text-gray-500 mb-8">
        برای رسیدن به اهدافت، برنامه مطالعاتی خودت رو تنظیم کن.
      </p>

      <div className="bg-background-default rounded-3xl border border-purple-primary/10 p-5 md:p-8">
        <div className="flex items-center gap-3 mb-7">
          <div className="w-11 h-11 rounded-2xl bg-purple-primary/10 flex items-center justify-center">
            <CalendarDays className="text-purple-primary" size={23} />
          </div>

          <div>
            <h3 className="font-[DanaNumberBold] text-default-black">
              برنامه جدید
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              زمان مطالعه خودت رو مشخص کن
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-default-black mb-2">
              انتخاب دوره
            </label>

            <div className="relative">
              <BookOpen
                size={19}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-primary"
              />

              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full h-12 pr-11 pl-4 rounded-xl border border-gray-200 bg-dashboard-box-bg text-default-black outline-none focus:border-purple-primary transition-colors"
              >
                <option value="">دوره موردنظر را انتخاب کن</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.title}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-default-black mb-2">
              تاریخ مطالعه
            </label>

            <DatePicker
              calendar={persian}
              locale={persian_fa}
              value={selectedDate}
              onChange={setSelectedDate}
              calendarPosition="bottom-right"
              className="study-calendar"
              inputClass="study-calendar-input"
              placeholder="تاریخ موردنظرت رو انتخاب کن"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-default-black mb-2">
                ساعت شروع
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-primary"
                />

                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full h-12 pr-11 pl-4 rounded-xl border border-gray-200 bg-dashboard-box-bg text-default-black outline-none focus:border-purple-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-default-black mb-2">
                ساعت پایان
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-primary"
                />

                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full h-12 pr-11 pl-4 rounded-xl border border-gray-200 bg-dashboard-box-bg text-default-black outline-none focus:border-purple-primary"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-default-black mb-2">
              توضیحات برنامه
              <span className="text-gray-400 mr-1">(اختیاری)</span>
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="مثلاً مطالعه فصل سوم React..."
              className="w-full rounded-xl border border-gray-200 bg-dashboard-box-bg p-4 text-sm text-default-black outline-none resize-none focus:border-purple-primary transition-colors"
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 h-12 rounded-xl bg-purple-primary text-white hover:opacity-90 transition-opacity"
          >
            <Plus size={20} />
            ثبت برنامه
          </button>
        </form>
      </div>

      <div className="mt-8">
        <h3 className="font-[DanaNumberBold] text-default-black mb-4">
          برنامه‌های من ({plans.length})
        </h3>

        {plans.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center">
            <CalendarDays
              size={35}
              className="mx-auto text-purple-primary mb-3"
            />

            <p className="text-sm text-gray-500">هنوز برنامه‌ای ثبت نکردی.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-background-default rounded-2xl p-5 border transition-colors ${
                  plan.status === "done"
                    ? "border-green-500/30"
                    : plan.status === "not-done"
                      ? "border-red-500/30"
                      : "border-purple-primary/10"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="min-w-0">
                    <h4 className="font-[DanaNumberBold] text-default-black">
                      {plan.course}
                    </h4>

                    <p className="text-sm text-gray-500 mt-2">
                      {plan.date} | {plan.startTime} تا {plan.endTime}
                    </p>

                    {plan.description && (
                      <p className="text-sm text-gray-500 mt-2">
                        {plan.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(plan.id, "done")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
                        plan.status === "done"
                          ? "bg-green-500 text-white"
                          : "bg-green-500/10 text-green-600 hover:bg-green-500/20"
                      }`}
                    >
                      <Check size={17} />
                      انجام شد
                    </button>

                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(plan.id, "not-done")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
                        plan.status === "not-done"
                          ? "bg-red-500 text-white"
                          : "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                      }`}
                    >
                      <X size={17} />
                      انجام نشد
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyGoals;
