import api from "./api";

const DELETE_FAVORITE_ID_FIELD = "CourseFavoriteId";

export const deleteFavoriteCourse = async (favoriteId) => {
  const token = localStorage.getItem("token");
  if (!token || token === "undefined" || token === "null") {
    throw new Error("برای حذف علاقه‌مندی، وارد حساب خود شوید.");
  }
  if (favoriteId === null || favoriteId === undefined || favoriteId === "") {
    throw new Error("شناسه علاقه‌مندی پیدا نشد؛ فهرست را به‌روزرسانی کنید.");
  }

  const body = new FormData();
  body.append(DELETE_FAVORITE_ID_FIELD, String(favoriteId));

  const { data } = await api.delete(
    "https://fe-api.hexorix.net/Course/DeleteCourseFavorite",
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": undefined,
      },
      data: body,
      timeout: 30000,
    },
  );

  if (data?.success !== true) {
    throw new Error(
      typeof data?.message === "string" ? data.message : "حذف دوره از طرف سرور تأیید نشد.",
    );
  }
  return data;
};

export const getMyFavoriteCourses = async () => {
  const token = localStorage.getItem("token");

  if (!token || token === "undefined" || token === "null") {
    throw new Error("برای مشاهده علاقه‌مندی‌ها وارد حساب خود شوید.");
  }

  const { data } = await api.get(
    "https://fe-api.hexorix.net/SharePanel/GetMyFavoriteCourses",
    {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15000,
    },
  );

  if (data?.success === false) {
    throw new Error(data.message || "دریافت علاقه‌مندی‌ها انجام نشد.");
  }

  return data;
};
