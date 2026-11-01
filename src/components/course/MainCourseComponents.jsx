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
    updateFilter,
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

  const totalCount = Number(coursesData?.totalCount || 0);
  const rowsPerPage = Number(filters?.RowsOfPage || 9);
  const totalPages = Math.ceil(totalCount / rowsPerPage);
  const currentPage = Number(filters?.PageNumber || 1);

  const handlePageChange = (page) => {
    updateFilter("PageNumber", page);
  };

  return (
    <main className="flex w-full min-w-0 flex-col justify-between lg:mr-85 lg:w-auto lg:flex-1">
      <div className="w-full min-w-0">
        <TopMainCourse />

        {isCoursesLoading && (
          <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-16">
            <div className="flex animate-pulse flex-col items-center gap-4">
              <div className="size-12 animate-spin rounded-full border-4 border-purple-primary border-t-transparent" />
              <p className="text-sm font-medium text-default-black">
                در حال دریافت دوره‌ها...
              </p>
            </div>
          </div>
        )}

        {!isCoursesLoading && isCoursesError && (
          <div className="mx-auto w-full max-w-7xl px-4 py-10" dir="rtl">
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-red-100 text-red-500">
                <AlertCircle size={26} />
              </div>

              <p className="text-base font-bold text-red-600">
                خطا در بارگذاری دوره‌ها
              </p>

              <p className="max-w-md text-sm text-red-500">
                {getPersianErrorMessage(coursesError)}
              </p>
            </div>
          </div>
        )}

        {!isCoursesLoading && !isCoursesError && visibleCourses.length > 0 && (
          <div className="mt-4 grid w-full grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6">
            {visibleCourses.map((course) => (
              <div key={course.courseId} className="w-full min-w-0">
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        )}

        {!isCoursesLoading &&
          !isCoursesError &&
          visibleCourses.length === 0 && (
            <div className="py-20 text-center text-md-gray">
              دوره‌ای با این مشخصات یافت نشد.
            </div>
          )}
      </div>

      {!isCoursesLoading && !isCoursesError && totalPages > 1 && (
        <nav
          aria-label="صفحه‌بندی دوره‌ها"
          className="mt-6 flex flex-wrap items-center justify-center gap-2 py-5"
          dir="rtl"
        >
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            const isActive = pageNum === currentPage;

            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => handlePageChange(pageNum)}
                aria-current={isActive ? "page" : undefined}
                className={`flex size-9 items-center justify-center rounded-xl text-sm font-medium transition-all sm:size-10 cursor-pointer ${
                  isActive
                    ? "bg-purple-primary text-default-light shadow-md"
                    : "border border-light-gray bg-default-light text-default-black hover:bg-medium-gray/20"
                }`}
              >
                {new Intl.NumberFormat("fa-IR").format(pageNum)}
              </button>
            );
          })}
        </nav>
      )}
    </main>
  );
};

export default MainCourseComponents;
