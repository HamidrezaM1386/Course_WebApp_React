import TopMainBlog from "./TopMainBlog";
import BlogCard from "./BlogCart";
import { useBlogContext } from "../../context/ContextBlog";
import { AlertCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLanguageSwitcher } from "@magic-translate/react";

const normalizeText = (value = "") => {
  return String(value)
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .toLowerCase()
    .trim();
};

const prepareBlog = (courses, searchText, sortBy) => {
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

const MainBlogComponents = () => {
  const paginationRef = useRef(null);

  const {
    blogData,
    isBlogLoading,
    isBlogError,
    blogError,
    filters,
    searchText,
    sortBy,
    updateFilter,
  } = useBlogContext();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const pageNumberFormatter = new Intl.NumberFormat(isRtl ? "fa-IR" : "en-US");

  const getErrorMessage = (err) => {
    if (!err) {
      return isRtl
        ? "خطای ناشناخته‌ای رخ داده است."
        : "An unknown error occurred.";
    }

    if (err.message === "Network Error" || err.code === "ERR_NETWORK") {
      return isRtl
        ? "ارتباط با سرور برقرار نشد! لطفاً اتصال اینترنت یا فیلترشکن خود را بررسی کنید."
        : "Could not connect to the server. Please check your internet connection.";
    }

    if (err.code === "ECONNABORTED" || err.message?.includes("timeout")) {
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
          ? "برای مشاهده مقالات دسترسی لازم وجود ندارد."
          : "You are not authorized to view the articles.",
        403: isRtl
          ? "اجازه دسترسی به این بخش را ندارید."
          : "You do not have permission to access this section.",
        404: isRtl
          ? "اطلاعات مقالات در سرور یافت نشد."
          : "Articles were not found on the server.",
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
      : "A connection error occurred.";
  };
  const apiBlog = blogData?.news ?? [];

  const blog =
    filters?.CostDown === 0 && filters?.CostUp === 0
      ? apiBlog.filter((course) => Number(course?.cost ?? 0) === 0)
      : apiBlog;

  const visibleBlog = prepareBlog(blog, searchText, sortBy);

  const totalCount = Number(blogData?.totalCount ?? 0);
  const rowsPerPage = Number(filters?.RowsOfPage ?? 9);
  const totalPages = Math.ceil(totalCount / rowsPerPage);
  const currentPage = Number(filters?.PageNumber ?? 1);

  useEffect(() => {
    const track = paginationRef.current;

    if (!track || track.scrollWidth <= track.clientWidth) return;

    const active = track.querySelector('[aria-current="page"]');
    if (!active) return;

    const trackRect = track.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    track.scrollBy({
      left:
        activeRect.left +
        activeRect.width / 2 -
        (trackRect.left + trackRect.width / 2),
    });
  }, [currentPage, totalPages, isBlogLoading, isBlogError, currentLanguage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      updateFilter("PageNumber", page);
    }
  };

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="flex w-full min-w-0 flex-col justify-between lg:mr-85 lg:w-auto lg:flex-1"
    >
      <div className="w-full min-w-0">
        <TopMainBlog />

        {isBlogLoading && (
          <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-16">
            <div className="flex animate-pulse flex-col items-center gap-4">
              <div className="size-12 animate-spin rounded-full border-4 border-purple-primary border-t-transparent" />

              <p className="text-sm font-medium text-default-black">
                {isRtl ? "در حال دریافت مقالات..." : "Loading articles..."}
              </p>
            </div>
          </div>
        )}

        {!isBlogLoading && isBlogError && (
          <div className="mx-auto w-full max-w-7xl px-4 py-10">
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-red-100 text-red-500">
                <AlertCircle size={26} />
              </div>

              <p className="text-base font-bold text-red-600">
                {isRtl ? "خطا در بارگذاری مقالات" : "Error Loading Articles"}
              </p>

              <p className="max-w-md text-sm text-red-500">
                {getErrorMessage(blogError)}
              </p>
            </div>
          </div>
        )}

        {!isBlogLoading && !isBlogError && visibleBlog.length > 0 && (
          <div className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleBlog.map((course) => (
              <div key={course.id} className="flex min-w-0 justify-center">
                <BlogCard course={course} />
              </div>
            ))}
          </div>
        )}

        {!isBlogLoading && !isBlogError && visibleBlog.length === 0 && (
          <div className="py-20 text-center text-md-gray">
            {isRtl
              ? "مقاله‌ای با این مشخصات یافت نشد."
              : "No articles found matching your criteria."}
          </div>
        )}
      </div>

      {!isBlogLoading && !isBlogError && totalPages > 1 && (
        <nav
          aria-label={isRtl ? "صفحه‌بندی مقالات" : "Article pagination"}
          className="mt-6 py-5"
          dir={isRtl ? "rtl" : "ltr"}
        >
          <div
            ref={paginationRef}
            className="flex w-full min-w-0 snap-x snap-proximity items-center gap-2 overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:overflow-visible"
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
                  aria-label={
                    isRtl
                      ? `صفحهٔ ${pageNumberFormatter.format(pageNum)}`
                      : `Page ${pageNumberFormatter.format(pageNum)}`
                  }
                  className={`flex size-11 shrink-0 cursor-pointer snap-center items-center justify-center rounded-xl text-sm font-medium transition-all sm:size-10 ${
                    isActive
                      ? "bg-purple-primary text-default-light shadow-md"
                      : "border border-light-gray bg-default-light text-default-black hover:bg-medium-gray/20"
                  }`}
                >
                  {pageNumberFormatter.format(pageNum)}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </main>
  );
};

export default MainBlogComponents;
