import { useQuery } from "@tanstack/react-query";
import {
  getMyCourseReservations,
  MY_RESERVATIONS_QUERY_KEY,
} from "../../service/courseReserve";

const DEFAULT_COURSE = {
  teacher: "محمدرضا سعادتی",
  startDate: "۲۵ اردیبهشت ۱۴۰۳",
};

const dateLabel = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString("fa-IR");
};

const priceLabel = (value) => {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !value.trim()) return null;
  const price = Number(value);
  if (!Number.isFinite(price) || price < 0) return null;
  return price === 0 ? "رایگان" : `${price.toLocaleString("fa-IR")} تومان`;
};

const getApproval = (reservation) => {
  const accepted = reservation.accept ?? reservation.isAccepted ?? reservation.isApproved;
  if (accepted === true) return { label: "تأیید شده", color: "border-success text-success" };
  if (accepted === false) return { label: "تأیید نشده", color: "border-gray-gray100 text-secondary-black" };
  return { label: "نامشخص", color: "border-gray-gray100 text-secondary-black" };
};

const Reservations = () => {
  const { data: reservations = [], isPending, isFetching, isError, error, refetch } = useQuery({
    queryKey: MY_RESERVATIONS_QUERY_KEY,
    queryFn: getMyCourseReservations,
    retry: false,
  });

  const errorMessage = error?.response?.status === 401
    ? "سرور دسترسی به فهرست رزروها را تأیید نکرد (401)."
    : !error?.response && !error?.code && error?.message
      ? error.message
      : "دریافت فهرست رزروها انجام نشد. دوباره تلاش کنید.";

  const status = isPending
    ? "در حال دریافت رزروها…"
    : isError
      ? errorMessage
      : !reservations.length
        ? "هنوز دوره‌ای رزرو نکرده‌اید."
        : "";

  return (
    <div dir="rtl" className="flex w-full flex-col gap-6 p-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-gray-gray100 bg-default-light px-6 py-4 shadow-sm">
        <h2 className="font-[KalamehNumberBold] text-lg text-default-black">رزروهای من</h2>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="cursor-pointer rounded-lg border border-purple-primary px-4 py-2 text-sm text-purple-primary disabled:opacity-50"
        >
          {isFetching ? "در حال دریافت…" : "به‌روزرسانی"}
        </button>
      </div>

      <div className="w-full overflow-x-auto rounded-2xl border border-gray-gray100 bg-default-light shadow-sm" aria-busy={isFetching}>
        <table className="w-full text-center">
          <thead className="bg-gray-gray100 text-sm text-default-black">
            <tr>
              {["#", "نام دوره", "استاد دوره", "تاریخ شروع دوره", "قیمت دوره", "وضعیت تأیید رزرو"].map((label) => (
                <th key={label} scope="col" className="whitespace-nowrap px-2 py-4">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-gray100 text-secondary-black">
            {status && (
              <tr>
                <td colSpan={6} className="px-2 py-6">
                  <span role={isError ? "alert" : "status"}>{status}</span>
                </td>
              </tr>
            )}
            {reservations.map((reservation, index) => {
              const course = reservation.course;
              const price = [reservation.cost, reservation.price, course?.cost, course?.price]
                .map(priceLabel)
                .find((label) => label !== null);
              const approval = getApproval(reservation);
              return (
                <tr key={reservation.reserveId ?? reservation.id ?? reservation.courseId ?? index} className="transition-colors hover:bg-gray-gray100">
                  <td className="px-2 py-4">{(index + 1).toLocaleString("fa-IR")}</td>
                  <td className="px-2 py-4">{reservation.courseName ?? reservation.courseTitle ?? course?.title ?? reservation.title ?? "—"}</td>
                  <td className="px-2 py-4">{reservation.teacherName?.trim() || course?.teacherName?.trim() || DEFAULT_COURSE.teacher}</td>
                  <td className="px-2 py-4">{dateLabel(reservation.startDate ?? course?.startDate) ?? DEFAULT_COURSE.startDate}</td>
                  <td className="px-2 py-4">{price ?? "—"}</td>
                  <td className="px-2 py-4">
                    <span className={`inline-block whitespace-nowrap rounded-xl border px-3 py-1 text-sm ${approval.color}`}>
                      {approval.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reservations;
