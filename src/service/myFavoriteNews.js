import axios from "axios";
import api from "./api";
import { getReservationToken } from "./courseReserve";

export const MY_FAVORITE_NEWS_QUERY_KEY = ["myFavoriteNews"];

export const addFavoriteNews = async (newsId) => {
  const token = getReservationToken();
  if (!token) throw new Error("برای افزودن بلاگ به علاقه‌مندی‌ها وارد حساب شوید.");
  if (!newsId) throw new Error("شناسهٔ بلاگ پیدا نشد.");

  const { data } = await api.post(
    "https://fe-api.hexorix.net/News/AddFavoriteNews",
    undefined,
    {
      params: { NewsId: newsId },
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": false,
      },
      timeout: 15000,
    },
  );

  if (data?.success !== true) {
    throw new Error(
      typeof data?.message === "string" && data.message.trim()
        ? data.message
        : "سرور افزودن بلاگ به علاقه‌مندی‌ها را تأیید نکرد.",
    );
  }

  return data;
};

export const getMyFavoriteNews = async ({ signal } = {}) => {
  const token = getReservationToken();
  if (!token) throw new Error("برای دیدن بلاگ‌های موردعلاقه وارد حساب شوید.");

  const { data } = await axios.get(
    "https://fe-api.hexorix.net/SharePanel/GetMyFavoriteNews",
    { headers: { Authorization: `Bearer ${token}` }, signal, timeout: 15000 },
  );

  if (data?.success === false) {
    throw new Error(
      typeof data.message === "string" && data.message.trim()
        ? data.message
        : "دریافت بلاگ‌های موردعلاقه انجام نشد.",
    );
  }

  return data;
};
