import TopMainCourse from "./TopMainCourse";
import CourseCard from "./CourseCard";
import { useCourseContext } from "../../context/ContextCourse";
import { AlertCircle } from "lucide-react";

const normalizeText = (value = "") => {
  return String(value)
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .toLowerCase()
    .trim();
};

const prepareCourses = (courses, searchText, sortBy) => {
  const normalizedQuery = normalizeText(searchText);

  const filteredCourses = courses.filter((course) => {
    if (!normalizedQuery) return true;

    const searchableText = normalizeText(
      `${course.title ?? ""} ${course.courseTitle ?? ""} ${
        course.technologyList ?? ""
      }`,
    );

    return searchableText.includes(normalizedQuery);
  });

  const sortedCourses = [...filteredCourses];

  switch (sortBy) {
    case "cheapest":
      return sortedCourses.sort(
        (first, second) => Number(first.cost ?? 0) - Number(second.cost ?? 0),
      );

    case "most-expensive":
      return sortedCourses.sort(
        (first, second) => Number(second.cost ?? 0) - Number(first.cost ?? 0),
      );

    case "most-liked":
      return sortedCourses.sort(
        (first, second) =>
          Number(second.likeCount ?? 0) - Number(first.likeCount ?? 0),
      );

    case "most-viewed":
      return sortedCourses.sort(
        (first, second) =>
          Number(second.viewCount ?? 0) - Number(first.viewCount ?? 0),
      );

    default:
      return sortedCourses;
  }
};

const MainCourseComponents = () => {
  const {
    coursesData,
    isCoursesLoading,
    isCoursesError,
    coursesError,
    filters,
    setFilters,
    searchText,
    sortBy,
  } = useCourseContext();

  const getPersianErrorMessage = (err) => {
    if (!err) return "خطای ناشناخته‌ای رخ داده است.";

    if (err.message === "Network Error" || err.code === "ERR_NETWORK") {
      return "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت یا فیلترشکن خود را بررسی کنید.";
    }

    if (err.code === "ECONNABORTED" || err.message?.includes("timeout")) {
      return "پاسخی از سرور دریافت نشد؛ زمان درخواست به پایان رسید.";
    }

    const status = err.response?.status;

    if (status) {
      switch (status) {
        case 400:
          return "درخواست نامعتبر است؛ اطلاعات ارسالی صحیح نمی‌باشد.";
        case 401:
          return "برای مشاهده دوره‌ها دسترسی لازم وجود ندارد.";
        case 403:
          return "اجازه دسترسی به این بخش را ندارید.";
        case 404:
          return "اطلاعات دوره‌ها در سرور یافت نشد.";
        case 500:
        case 502:
        case 503:
          return "سرور موقتاً با مشکل مواجه شده است؛ لطفاً کمی بعد مجدداً تلاش کنید.";
        default:
          return `خطایی با کد ${status} در سرور رخ داده است.`;
      }
    }

    return "مشکلی در برقراری ارتباط با سرور پیش آمده است.";
  };

  const apiCourses = coursesData?.courseFilterDtos || [];

  const courses =
    filters?.CostDown === 0 && filters?.CostUp === 0
      ? apiCourses.filter((course) => Number(course?.cost ?? 0) === 0)
      : apiCourses;

  const visibleCourses = prepareCourses(courses, searchText, sortBy);

  const totalCount = coursesData?.totalCount || 0;
  const rowsPerPage = filters?.RowsOfPage || 9;
  const totalPages = Math.ceil(totalCount / rowsPerPage);
  const currentPage = filters?.PageNumber || 1;

  const handlePageChange = (page) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      PageNumber: page,
    }));
  };

  return (
    <div className="w-full mr-85 flex flex-col justify-between">
      <div>
        <TopMainCourse />

        {isCoursesLoading && (
          <div className="w-full max-w-7xl mx-auto px-4 py-16 flex justify-center items-center">
            <div className="animate-pulse flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full border-4 border-purple-primary border-t-transparent animate-spin"></div>
              <p className="text-default-black font-medium text-sm">
                در حال دریافت دوره‌ها...
              </p>
            </div>
          </div>
        )}

        {!isCoursesLoading && isCoursesError && (
          <div className="w-full max-w-7xl mx-auto px-4 py-10" dir="rtl">
            <div className="bg-red-50/70 border border-red-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                <AlertCircle size={26} />
              </div>

              <p className="font-bold text-red-600 text-base">
                خطا در بارگذاری دوره‌ها
              </p>

              <p className="text-sm text-red-500 max-w-md">
                {getPersianErrorMessage(coursesError)}
              </p>
            </div>
          </div>
        )}

        {!isCoursesLoading && !isCoursesError && visibleCourses.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-6 justify-center lg:justify-start">
            {visibleCourses.map((course) => (
              <div
                key={course.courseId}
                className="w-full sm:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] flex justify-center"
              >
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        )}

        {!isCoursesLoading &&
          !isCoursesError &&
          visibleCourses.length === 0 && (
            <div className="text-center py-20 text-zinc-500 dark:text-zinc-400">
              دوره‌ای با این مشخصات یافت نشد.
            </div>
          )}
      </div>

      {!isCoursesLoading && !isCoursesError && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 py-8 mt-auto">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            const isActive = pageNum === currentPage;

            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => handlePageChange(pageNum)}
                className={`w-10 h-10 rounded-xl font-medium text-sm transition-all cursor-pointer flex items-center justify-center ${
                  isActive
                    ? "bg-purple-primary text-white shadow-md"
                    : "bg-default-light text-default-black border border-light-gray hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {new Intl.NumberFormat("fa-IR").format(pageNum)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MainCourseComponents;
