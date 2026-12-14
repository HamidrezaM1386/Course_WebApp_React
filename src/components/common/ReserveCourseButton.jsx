import { useRef, useState } from "react";
import { reserveCourse } from "../../service/courseReserve";
import { toast } from "react-hot-toast";
import { Check, LoaderCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

const ReserveCourseButton = ({ courseId, iconSrc, className = "", iconClassName }) => {
  const queryClient = useQueryClient();
  const busy = useRef(false);
  const [loading, setLoading] = useState(false);
  const [reserved, setReserved] = useState(false);

  const handleReserve = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (busy.current || reserved) return;

    if (!courseId) {
      toast.error("شناسهٔ دوره پیدا نشد.");
      return;
    }

    busy.current = true;
    setLoading(true);
    try {
      await reserveCourse(courseId);
      setReserved(true);
      toast.success("رزرو دوره ثبت شد؛ منتظر تأیید ادمین باشید.");
      void queryClient.invalidateQueries({ queryKey: ["myReservations"] }).catch(() => {});
    } catch (error) {
      const message = error.response?.data?.message || (!error.response && !error.code ? error.message : null);
      if (error.response?.status === 401) {
        toast.error("سرور اعتبار ورود را تأیید نکرد (401). رزرو ثبت نشده است.");
      } else if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
        toast.error("پاسخ رزرو دریافت نشد؛ قبل از تلاش دوباره، رزروهای خود را بررسی کنید.");
      } else {
        toast.error(
          typeof message === "string"
            ? message
            : "رزرو تأیید نشد؛ اتصال و وضعیت رزروهای خود را بررسی کنید.",
        );
      }
    } finally {
      busy.current = false;
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleReserve}
      disabled={loading || reserved}
      aria-label={reserved ? "رزرو ثبت شد؛ در انتظار تأیید ادمین" : "رزرو دوره"}
      aria-busy={loading}
      title={reserved ? "در انتظار تأیید ادمین" : "رزرو دوره"}
      className={`${className} disabled:cursor-default disabled:opacity-60`}
    >
      {loading ? (
        <LoaderCircle size={18} className="animate-spin text-white" />
      ) : reserved ? (
        <Check size={18} className="text-white" />
      ) : (
        <img src={iconSrc} alt="" className={iconClassName} />
      )}
    </button>
  );
};

export default ReserveCourseButton;
