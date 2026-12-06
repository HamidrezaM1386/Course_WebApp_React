import React, { useState } from "react";

const mockPayments = [
  {
    id: "110290",
    date: "2026-11-20",
    title: "دوره جامع ری اکت",
    amount: 1800000,
    status: "موفق",
  },
  {
    id: "110291",
    date: "2026-11-20",
    title: " دوره جامع تیلویند ",
    amount: 1100000,
    status: "ناموفق",
  },
  {
    id: "110292",
    date: "2026-11-20",
    title: " دوره جامع فیگما ",
    amount: 1400000,
    status: "موفق",
  },
];

const formPrice = (value) => {
  if (value === null || value === undefined || value === "") return "_";
  const price = Number(value);
  if (!Number.isFinite(price)) return "_";
  return price === 0
    ? " رایگان "
    : `${new Intl.NumberFormat("fa-IR").format(price)} تومان `;
};

const formDate = (value) => {
  if (!value) return "_";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "_" : date.toLocaleDateString("fa-IR");
};

const Payments = () => {
  const [isFetching, setIsFetching] = useState(false);
  const payments = mockPayments;

  const handleRefresh = () => {
    setIsFetching(true);
    setTimeout(() => setIsFetching(false), 1000);
  };

  return (
    <div className="flex w-full flex-col gap-6 p-4" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-gray-gray100 bg-dashboard-box-bg px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <h2 className="font-[KalamehNumberBold] text-lg text-default-black">
            تاریخچه پرداخت ها
          </h2>
          <span className="rounded-lg bg-purple-primary/10 px-2 py-1 text-xs text-purple-primary">
            {payments.length.toLocaleString("fa-IR")} تراکنش
          </span>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={isFetching}
          className="cursor-pointer rounded-lg border border-purple-primary px-4 py-2 text-sm text-purple-primary transition-colors hover:bg-purple-primary hover:text-default-light disabled:cursor-wait disabled:opacity-50"
        >
          {isFetching ? " در حال دریافت... " : " به‌روزرسانی "}
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-2xl border border-gray-gray100 bg-dashboard-box-bg shadow-sm">
        <div className="w-full overflow-x-auto" aria-busy={isFetching}>
          <table className="w-full min-w-[700px] text-center">
            <thead className="bg-gray-gray100 text-sm text-default-black">
              <tr>
                <th scope="col" className="px-3 py-4">
                  شماره تراکنش
                </th>
                <th scope="col" className="px-3 py-4">
                  عنوان دوره
                </th>
                <th scope="col" className="px-3 py-4">
                  تاریخ
                </th>
                <th scope="col" className="px-3 py-4">
                  مبلغ
                </th>
                <th scope="col" className="px-3 py-4">
                  وضعیت
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-gray100">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-sm text-md-gray">
                    هنوز هیچ پرداختی انجام نداده اید.
                  </td>
                </tr>
              ) : (
                payments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="text-sm text-secondary-black transition-colors hover:bg-gray-gray100"
                  >
                    <td className="whitespace-nowrap px-3 py-4 text-xs text-gray-500">
                      {payment.id}
                    </td>
                    <td className="px-3 py-4 font-[DanaNumberBold]">
                      {payment.title}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4">
                      {formDate(payment.date)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 font-[DanaNumberBold]">
                      {formPrice(payment.amount)}
                    </td>
                    <td className="px-3 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-xl border px-3 py-1 text-xs ${
                          payment.status === "موفق"
                            ? "border-success text-success bg-success-bg"
                            : "border-error text-error bg-error-bg"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payments;
