import axios from "axios";

export const getReservationToken = () => {
  const stored = localStorage.getItem("token");
  if (!stored) return "";

  let token = stored.trim();
  try {
    const parsed = JSON.parse(token);
    if (typeof parsed === "string") token = parsed;
  } catch {
    //
  }
  token = token.replace(/^Bearer\s+/i, "").trim();
  return token === "undefined" || token === "null" ? "" : token;
};

export const MY_RESERVATIONS_QUERY_KEY = ["myReservations"];

export const getMyCourseReservations = async ({ signal } = {}) => {
  const token = getReservationToken();
  if (!token) throw new Error("برای مشاهدهٔ رزروها وارد حساب خود شوید.");

  const { data } = await axios.get(
    "https://fe-api.hexorix.net/SharePanel/GetMyCoursesReserve",
    {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15000,
      signal,
    },
  );

  if (data?.success === false) {
    throw new Error(
      typeof data.message === "string" ? data.message : "دریافت رزروها انجام نشد.",
    );
  }

  const rows = [data, data?.data, data?.courseReserves, data?.data?.courseReserves]
    .find(Array.isArray);
  if (!rows) throw new Error("قالب پاسخ فهرست رزروها قابل خواندن نیست.");
  return rows;
};

export const reserveCourse = async (courseId) => {
  const token = getReservationToken();
  if (!token) {
    throw new Error("برای رزرو دوره ابتدا وارد حساب کاربری شوید.");
  }
  if (!courseId) {
    throw new Error("شناسهٔ دوره پیدا نشد.");
  }

  const { data } = await axios.post(
    "https://fe-api.hexorix.net/CourseReserve/ReserveAdd",
    { courseId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      timeout: 30000,
    },
  );

  if (data?.success !== true) {
    throw new Error(
      typeof data?.message === "string"
        ? data.message
        : "ثبت رزرو توسط سرور تأیید نشد.",
    );
  }
  return data;
};
