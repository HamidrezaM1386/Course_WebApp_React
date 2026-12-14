import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Check, LoaderCircle } from "lucide-react";
import axios from "axios";

const FavoriteCourseButton = ({ courseId, iconSrc, className = "", iconClassName }) => {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [notice, setNotice] = useState(null);

  const showMessage = (text, success = false) => {
    setNotice({ text, success });
  };

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleFavorite = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (loading || added) return;

    const token = localStorage.getItem("token");

    if (!token || token === "undefined" || token === "null") {
      showMessage("برای افزودن به علاقه‌مندی‌ها، ابتدا ثبت‌نام کنید یا وارد حساب شوید.");
      return;
    }

    if (!courseId) {
      showMessage("شناسه دوره پیدا نشد.");
      return;
    }

    setLoading(true);
    setNotice(null);

    try {
      const { data } = await axios.post(
        "https://fe-api.hexorix.net/Course/AddCourseFavorite",
        { courseId },
        {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 15000,
        },
      );

      if (data?.success !== true) {
        showMessage(
          typeof data?.message === "string"
            ? data.message
            : "افزودن به علاقه‌مندی‌ها تأیید نشد. لطفاً وضعیت ورود خود را بررسی کنید.",
        );
        return;
      }

      setAdded(true);
      showMessage("دوره به علاقه‌مندی‌ها اضافه شد.", true);
      void queryClient.invalidateQueries().catch(() => {});
    } catch (error) {
      const message = error.response?.data?.message;

      if (error.response?.status === 401) {
        showMessage("لطفاً دوباره وارد حساب خود شوید.");
      } else {
        showMessage(
          typeof message === "string"
            ? message
            : "افزودن به علاقه‌مندی‌ها انجام نشد. دوباره تلاش کنید.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleFavorite}
        disabled={loading || added}
        aria-label={added ? "به علاقه‌مندی‌ها اضافه شد" : "افزودن به علاقه‌مندی‌ها"}
        aria-busy={loading}
        className={`${className} disabled:cursor-default disabled:opacity-60`}
      >
        {loading ? (
          <LoaderCircle size={18} className="animate-spin text-purple-primary" />
        ) : added ? (
          <Check size={18} className="text-purple-primary" />
        ) : (
          <img src={iconSrc} alt="" className={iconClassName} />
        )}
      </button>

      {notice && createPortal(
        <div
          dir="rtl"
          role={notice.success ? "status" : "alert"}
          className={`fixed top-20 left-1/2 z-[9999] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-xl border bg-default-light p-4 text-sm leading-6 shadow-lg ${notice.success ? "border-green-300 text-green-700" : "border-red-300 text-red-600"}`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            aria-label="بستن پیام"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setNotice(null);
            }}
            className="shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>,
        document.body,
      )}
    </>
  );
};

export default FavoriteCourseButton;
