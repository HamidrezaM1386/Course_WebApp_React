import { useState } from "react";
import reactCourseIcon from "../../assets/icon/dashboard/reactCourse.svg";
import {
  useDeleteFavoriteCourse,
  useMyFavoriteCourses,
} from "../../queries/useMyFavoriteCourses";
import FavoriteCoursesSkeleton from "../../components/common/FavoriteCoursesSkeleton";
const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  const price = Number(value);
  if (!Number.isFinite(price)) return "—";
  return price === 0
    ? "رایگان"
    : `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fa-IR");
};

const FavoriteCourses = () => {
  const deletion = useDeleteFavoriteCourse();
  const [notice, setNotice] = useState(null);

  const handleDelete = async (favoriteId) => {
    if (deletion.isPending) return;
    if (!window.confirm("این دوره از علاقه‌مندی‌ها حذف شود؟")) return;
    setNotice(null);
    try {
      await deletion.mutateAsync(favoriteId);
      setNotice({ success: true, text: "دوره از علاقه‌مندی‌ها حذف شد." });
    } catch (error) {
      const serverMessage = error.response?.data?.message;
      setNotice({
        success: false,
        text:
          error.code === "ECONNABORTED" || error.code === "ETIMEDOUT"
            ? "پاسخ حذف در زمان مقرر دریافت نشد؛ نتیجه مشخص نیست. قبل از تلاش دوباره، به‌روزرسانی را بزنید تا وضعیت دوره بررسی شود."
            : error.response?.status === 401
              ? "نشست شما معتبر نیست؛ دوباره وارد حساب شوید."
              : typeof serverMessage === "string"
                ? serverMessage
                : error.message || "حذف انجام نشد؛ دوباره تلاش کنید.",
      });
    }
  };

  const {
    data: courses = [],
    isLoggedIn,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useMyFavoriteCourses();

  const errorMessage =
    error?.response?.status === 401
      ? "نشست شما معتبر نیست. دوباره وارد حساب شوید."
      : error?.response
        ? "دریافت علاقه‌مندی‌ها انجام نشد. دوباره تلاش کنید."
        : error?.message || "دریافت علاقه‌مندی‌ها انجام نشد.";

  let status = "";
  if (!isLoggedIn) status = "برای مشاهده علاقه‌مندی‌ها وارد حساب خود شوید.";
  else if (isPending) status = "در حال دریافت علاقه‌مندی‌ها…";
  else if (isError) status = errorMessage;
  else if (!courses.length)
    status = "هنوز دوره‌ای به علاقه‌مندی‌ها اضافه نکرده‌اید.";

  return (
    <div dir="rtl" className="flex w-full flex-col gap-6 p-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-gray-gray100 bg-default-light px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <h2 className="font-[KalamehNumberBold] text-lg text-default-black">
            دوره‌های موردعلاقه
          </h2>
          {isLoggedIn && !isPending && !isError && (
            <span className="rounded-lg bg-purple-primary/10 px-2 py-1 text-xs text-purple-primary">
              {courses.length.toLocaleString("fa-IR")} دوره
            </span>
          )}
        </div>
        {isLoggedIn && (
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

      {notice && (
        <div
          role={notice.success ? "status" : "alert"}
          className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-sm ${notice.success ? "border-green-300 text-green-700" : "border-red-300 text-red-600"}`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            aria-label="بستن پیام"
            onClick={() => setNotice(null)}
          >
            ✕
          </button>
        </div>
      )}

      <div className="w-full overflow-hidden rounded-2xl border border-gray-gray100 bg-default-light shadow-sm">
        <div
          className="w-full overflow-x-auto"
          aria-busy={isLoggedIn && isFetching}
        >
          <table className="w-full min-w-[700px] text-center">
            <thead className="bg-gray-gray100 text-sm text-default-black">
              <tr>
                <th scope="col" className="px-3 py-4">
                  تصویر
                </th>
                <th scope="col" className="px-3 py-4">
                  نام دوره
                </th>
                <th scope="col" className="px-3 py-4">
                  استاد دوره
                </th>
                <th scope="col" className="px-3 py-4">
                  شروع دوره
                </th>
                <th scope="col" className="px-3 py-4">
                  قیمت دوره
                </th>
                <th scope="col" className="px-3 py-4">
                  سطح
                </th>
                <th scope="col" className="px-3 py-4">
                  حذف
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-gray100">
              {isLoggedIn && isPending ? (
                <tr>
                  <td colSpan={7} className="p-0">
                    <FavoriteCoursesSkeleton count={5} />
                  </td>
                </tr>
              ) : status ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-sm text-md-gray">
                    <span role={isError ? "alert" : "status"}>{status}</span>
                  </td>
                </tr>
              ) : (
                courses.map((favorite) => {
                  const course = { ...favorite, ...favorite.course };
                  const favoriteId = favorite.favoriteId ?? favorite.id;
                  const isDeleting =
                    deletion.isPending && deletion.variables === favoriteId;

                  return (
                    <tr
                      key={
                        favorite.favoriteId ?? favorite.id ?? course.courseId
                      }
                      className="text-sm text-secondary-black transition-colors hover:bg-gray-gray100"
                    >
                      <td className="px-3 py-4">
                        <img
                          src={
                            course.tumbImageAddress ||
                            course.imageAddress ||
                            reactCourseIcon
                          }
                          alt=""
                          className="mx-auto h-12 w-12 rounded-lg object-contain"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = reactCourseIcon;
                          }}
                        />
                      </td>
                      <td className="px-3 py-4">{course.title || "—"}</td>
                      <td className="px-3 py-4">{course.teacherName || "—"}</td>
                      <td className="whitespace-nowrap px-3 py-4">
                        {formatDate(course.startTime)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4">
                        {formatPrice(course.cost ?? course.price)}
                      </td>
                      <td className="px-3 py-4">
                        {course.levelName ? (
                          <span className="inline-block whitespace-nowrap rounded-xl border border-purple-secondary px-3 py-1 text-xs text-purple-secondary">
                            {course.levelName}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-3 py-4">
                        <button
                          type="button"
                          disabled={
                            deletion.isPending ||
                            favoriteId == null ||
                            favoriteId === ""
                          }
                          onClick={() => handleDelete(favoriteId)}
                          aria-label={`حذف ${course.title || "دوره"} از علاقه‌مندی‌ها`}
                          aria-busy={isDeleting}
                          className="cursor-pointer whitespace-nowrap rounded-lg border border-red-300 px-3 py-2 text-xs text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isDeleting ? "در حال حذف…" : "حذف"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FavoriteCourses;
