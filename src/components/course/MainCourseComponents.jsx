import TopMainCourse from "./TopMainCourse";
import CourseCard from "./CourseCard";
import { useCourseContext } from "../../context/ContextCourse";
import { useLanguageSwitcher } from "@magic-translate/react";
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
        Array.isArray(course.technologyList)
          ? course.technologyList.join(" ")
          : course.technologyList ?? ""
      }`
    );

    return searchableText.includes(normalizedQuery);
  });

  const sortedCourses = [...filteredCourses];

  switch (sortBy) {
    case "cheapest":
      return sortedCourses.sort(
        (first, second) =>
          Number(first.cost ?? 0) - Number(second.cost ?? 0)
      );

    case "most-expensive":
      return sortedCourses.sort(
        (first, second) =>
          Number(second.cost ?? 0) - Number(first.cost ?? 0)
      );

    case "most-liked":
      return sortedCourses.sort(
        (first, second) =>
          Number(second.likeCount ?? 0) -
          Number(first.likeCount ?? 0)
      );

    case "most-viewed":
      return sortedCourses.sort(
        (first, second) =>
          Number(second.viewCount ?? 0) -
          Number(first.viewCount ?? 0)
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

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const getErrorMessage = (err) => {
    if (!err) {
      return isRtl
        ? "خطای ناشناخته‌ای رخ داده است."
        : "An unknown error occurred.";
    }

    if (
      err.message === "Network Error" ||
      err.code === "ERR_NETWORK"
    ) {
      return isRtl
        ? "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت یا فیلترشکن خود را بررسی کنید."
        : "Could not connect to the server. Please check your internet connection.";
    }

    if (
      err.code === "ECONNABORTED" ||
      err.message?.includes("timeout") 
    ) {
      return isRtl
        ? "پاسخی از سرور دریافت نشد؛ زمان درخواست به پایان رسید."
        : "The server did not respond in time. The request timed out.";
    }

    const status = err.response?.status;

    if (status) {
      const messages = {
        400: isRtl
          ? "درخواست نامعتبر است؛ اطلاعات ارسالی صحیح نمی‌باشد."
          : "Invalid request. The submitted information is incorrect.",

        401: isRtl
          ? "برای مشاهده دوره‌ها دسترسی لازم وجود ندارد."
          : "You are not authorized to view courses.",

        403: isRtl
          ? "اجازه دسترسی به این بخش را ندارید."
          : "You do not have permission to access this section.",

        404: isRtl
          ? "اطلاعات دوره‌ها در سرور یافت نشد."
          : "Course information was not found on the server.",

        500: isRtl
          ? "سرور موقتاً با مشکل مواجه شده است؛ لطفاً کمی بعد مجدداً تلاش کنید."
          : "The server encountered an error. Please try again later.",

        502: isRtl
          ? "سرور موقتاً با مشکل مواجه شده است؛ لطفاً کمی بعد مجدداً تلاش کنید."
          : "The server encountered an error. Please try again later.",

        503: isRtl
          ? "سرور موقتاً با مشکل مواجه شده است؛ لطفاً کمی بعد مجدداً تلاش کنید."
          : "The server encountered an error. Please try again later.",
      };
      return (
        messages[status] ||
        (isRtl
          ? `خطایی با کد ${status} در سرور رخ داده است.`
          : `A server error occurred with code ${status}.`)
      );
    }

    return isRtl
      ? "مشکلی در برقراری ارتباط با سرور پیش آمده است."
      : "A problem occurred while connecting to the server.";
  };

  const apiCourses = Array.isArray(coursesData?.courseFilterDtos)
    ? coursesData.courseFilterDtos
    : [];

  const courses =
    filters?.CostDown === 0 && filters?.CostUp === 0
      ? apiCourses.filter(
          (course) => Number(course?.cost ?? 0) === 0
        )
      : apiCourses;

  const visibleCourses = prepareCourses(
    courses,
    searchText,
    sortBy
  );

  const totalCount = Number(coursesData?.totalCountv ||  0);
  const rowsPerPage = Number(filters?.RowsOfPage || 9);
  const totalPages = Math.ceil(totalCount / rowsPerPage);
  const currentPage = Number(filters?.PageNumber || 1);

  const handlePageChange = (page) => {
    updateFilter("PageNumber", page);
  };

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="flex w-full min-w-0 flex-col justify-between lg:mr-85 lg:w-auto lg:flex-1"
    >
      <div className="w-full min-w-0">
        <TopMainCourse />

        {/* Loading */}
        {isCoursesLoading && (
          <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-16">
            <div className="flex animate-pulse flex-col items-center gap-4">
              <div className="size-12 animate-spin rounded-full border-4 border-purple-primary border-t-transparent" />

              <p className="text-sm font-medium text-default-black">
                {isRtl
                  ? "در حال دریافت دوره‌ها..."
                  : "Loading courses..."}
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {!isCoursesLoading && isCoursesError && (
          <div className="mx-auto w-full max-w-7xl px-4 py-10">
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-red-100 text-red-500">
                <AlertCircle size={26} />
              </div>

              <p className="text-base font-bold text-red-600">
                {isRtl
                  ? "خطا در بارگذاری دوره‌ها"
                  : "Error Loading Courses"}
              </p>

              <p className="max-w-md text-sm text-red-500">
                {getErrorMessage(coursesError)}
              </p>
            </div>
          </div>
        )}

        {/* Courses */}
        {!isCoursesLoading &&
          !isCoursesError &&
          visibleCourses.length > 0 && (
            <div className="mt-4 grid w-full grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6">
              {visibleCourses.map((course) => (
                <div
                  key={course.courseId}
                  className="w-full min-w-0"
                >
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          )}

        {/* Empty State */}
        {!isCoursesLoading &&
          !isCoursesError &&
          visibleCourses.length === 0 && (
            <div className="py-20 text-center text-md-gray">
              {isRtl
                ? "دوره‌ای با این مشخصات یافت نشد."
                : "No courses found matching your search."}
            </div>
          )}
      </div>

      {/* Pagination */}
      {!isCoursesLoading &&
        !isCoursesError &&
        totalPages > 1 && (
          <nav
            aria-label={
              isRtl ? "صفحه‌بندی دوره‌ها" : "Course pagination"
            }
            className="mt-6 flex flex-wrap items-center justify-center gap-2 py-5"
          >
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNum = index + 1;
              const isActive = pageNum === currentPage;return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex size-9 cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition-all sm:size-10 ${
                    isActive
                      ? "bg-purple-primary text-default-light shadow-md"
                      : "border border-light-gray bg-default-light text-default-black hover:bg-medium-gray/20"
                  }`}
                >
                  {new Intl.NumberFormat(
                    isRtl ? "fa-IR" : "en-US"
                  ).format(pageNum)}
                </button>
              );
            })}
          </nav>
        )}
    </main>
  );
};

export default MainCourseComponents;