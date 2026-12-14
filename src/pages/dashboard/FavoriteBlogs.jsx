import { useQuery } from "@tanstack/react-query";
import { getReservationToken } from "../../service/courseReserve";
import {
  getMyFavoriteNews,
  MY_FAVORITE_NEWS_QUERY_KEY,
} from "../../service/myFavoriteNews";
import FavoriteBlogsSkeleton from "../../components/common/FavoriteBlogSkeleton";
const columns = ["ردیف", "عنوان بلاگ", "نویسنده", "تاریخ انتشار", "دسته‌بندی"];
const rowClass =
  "grid grid-cols-[3.5rem_minmax(0,2fr)_repeat(3,minmax(0,1fr))] items-center text-center";

let lastToken;
let sessionVersion = 0;
const getSessionVersion = (token) => {
  if (token !== lastToken) {
    lastToken = token;
    sessionVersion += 1;
  }
  return sessionVersion;
};

const listKeys = [
  "favoriteNewsDto",
  "favoriteNewsDtos",
  "favoriteNews",
  "favoriteNewsList",
  "myFavoriteNews",
  "myFavoriteNewsDto",
  "myFavoriteNewsDtos",
  "newsFavoriteDto",
  "newsFavoriteDtos",
  "newsFavorites",
  "news",
  "newsList",
  "items",
];

const selectFavoriteBlogs = (response) => {
  const rows = [response, response?.data]
    .flatMap((container) => [
      container,
      ...listKeys.map((key) => container?.[key]),
    ])
    .find(Array.isArray);

  if (
    !rows ||
    rows.some((row) => !row || typeof row !== "object" || Array.isArray(row))
  ) {
    throw new Error("قالب پاسخ فهرست بلاگ‌های موردعلاقه قابل خواندن نیست.");
  }

  return rows.map((row) => {
    const news = row.news ?? row.newsDto ?? row.detailsNewsDto ?? row;
    return {
      id:
        row.favoriteId ??
        row.favoriteNewsId ??
        row.id ??
        row.newsId ??
        news.newsId ??
        news.id,
      title: news.title || news.newsTitle || row.newsTitle || row.title || "—",
      author:
        news.addUserFullName ||
        news.authorName ||
        row.addUserFullName ||
        row.authorName ||
        "—",
      date:
        news.insertDate ??
        news.publishDate ??
        row.insertDate ??
        row.publishDate,
      category:
        news.newsCatregoryName ||
        news.newsCategoryName ||
        news.categoryName ||
        row.newsCatregoryName ||
        row.newsCategoryName ||
        "—",
    };
  });
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fa-IR");
};

const describeError = (error) => {
  const status = error?.response?.status;
  if (status === 401)
    return "سرور توکن ورود را نپذیرفت (401). دوباره وارد حساب شوید.";
  if (status === 403) return "حساب شما اجازهٔ دریافت این فهرست را ندارد (403).";
  if (status) return `دریافت فهرست ناموفق بود (HTTP ${status}).`;
  if (["ECONNABORTED", "ETIMEDOUT"].includes(error?.code)) {
    return "پاسخ سرور به‌موقع نرسید. دوباره تلاش کنید.";
  }
  if (error?.code === "ERR_NETWORK") {
    return "مرورگر پاسخی از سرور دریافت نکرد. اتصال شبکه و خطاهای CORS را در Network بررسی کنید.";
  }
  return error?.message || "دریافت بلاگ‌های موردعلاقه انجام نشد.";
};

const FavoriteBlogs = () => {
  const token = getReservationToken();
  const {
    data: blogs = [],
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [...MY_FAVORITE_NEWS_QUERY_KEY, getSessionVersion(token)],
    queryFn: getMyFavoriteNews,
    select: selectFavoriteBlogs,
    enabled: Boolean(token),
    refetchOnMount: "always",
    gcTime: 0,
    retry: false,
  });

  const status = !token
    ? "توکن ورود پیدا نشد؛ درخواست فهرست ارسال نشده است."
    : isPending
      ? "در حال دریافت بلاگ‌های موردعلاقه…"
      : isError
        ? describeError(error)
        : !blogs.length
          ? "هنوز بلاگی به علاقه‌مندی‌ها اضافه نکرده‌اید."
          : "";

  return (
    <section
      dir="rtl"
      aria-labelledby="favorite-blogs-heading"
      className="flex w-full flex-col gap-6 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-gray-gray100 bg-default-light px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <h2
            id="favorite-blogs-heading"
            className="font-[KalamehNumberBold] text-lg text-default-black"
          >
            بلاگ‌های موردعلاقه
          </h2>
          {token && !isPending && !isError && (
            <span className="rounded-lg bg-purple-primary/10 px-2 py-1 text-xs text-purple-primary">
              {blogs.length.toLocaleString("fa-IR")} بلاگ
            </span>
          )}
        </div>
        {token && (
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="cursor-pointer rounded-lg border border-purple-primary px-4 py-2 text-sm text-purple-primary disabled:cursor-wait disabled:opacity-50 transition-colors hover:bg-purple-primary hover:text-default-light"
          >
            {isFetching ? "در حال دریافت…" : "به‌روزرسانی"}
          </button>
        )}
      </div>

      <div
        className="w-full overflow-hidden rounded-2xl border border-gray-gray100 bg-default-light shadow-sm"
        aria-busy={Boolean(token) && isFetching}
      >
        {token && isPending ? (
          <FavoriteBlogsSkeleton count={5} />
        ) : status ? (
          <p
            role={token && isError ? "alert" : "status"}
            className="px-4 py-12 text-center text-sm text-secondary-black"
          >
            {status}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[580px]">
              <div
                aria-hidden="true"
                className={`${rowClass} bg-gray-gray100 text-sm font-bold text-default-black`}
              >
                {columns.map((label) => (
                  <div key={label} className="px-3 py-4">
                    {label}
                  </div>
                ))}
              </div>
              <ul
                role="list"
                className="m-0 list-none divide-y divide-gray-gray100 p-0 text-sm text-secondary-black"
              >
                {blogs.map((blog, index) => (
                  <li
                    key={blog.id ?? index}
                    className={`${rowClass} transition-colors hover:bg-gray-gray100`}
                  >
                    {[
                      (index + 1).toLocaleString("fa-IR"),
                      blog.title,
                      blog.author,
                      formatDate(blog.date),
                      blog.category,
                    ].map((value, column) => (
                      <div
                        key={columns[column]}
                        className="break-words px-3 py-4"
                      >
                        <span className="sr-only">{columns[column]}: </span>
                        {value}
                      </div>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FavoriteBlogs;
