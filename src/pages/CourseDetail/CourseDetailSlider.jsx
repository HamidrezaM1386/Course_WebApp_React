import { useRef } from "react";
import Right from "../../assets/icon/course detail/Right.png";
import Left from "../../assets/icon/course detail/Left.png";
import eye2 from "../../assets/icon/course detail/eye2.png";
import Date2 from "../../assets/icon/course detail/Date2.png";
import { useQuery } from "@tanstack/react-query";
import api from "../../service/api";

const fetchSliderBlogs = async () => {
  const response = await api.get("/News", {
    params: {
      PageNumber: 1,
      RowsOfPage: 10,
    },
  });

  return (response.data.news || []).filter(
    (blog) => blog.active && blog.isSlider,
  );
};

const CourseDetailSlider = () => {
  const track = useRef(null);
  const {
    data: sliderBlogs = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["sliderBlogs"],
    queryFn: fetchSliderBlogs,
  });
  // هر کلیک به اندازه‌ی عرض یک کارت اسکرول می‌کنه
  const slide = (dir) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  const btn =
    "absolute top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-lg bg-violet-600 text-lg text-white hover:bg-violet-700";

  {
    isLoading && (
      <p className="py-10 text-center">در حال دریافت اطلاعات بلاگ‌ها...</p>
    );
  }

  {
    isError && (
      <p className="py-10 text-center text-red-500">
        دریافت اطلاعات بلاگ‌ها با خطا مواجه شد.
      </p>
    );
  }
  return (
    <section dir="rtl" className="mx-auto max-w-8xl px-4 py-10">
      <h2 className="text-center text-2xl font-black sm:text-3xl">
        بلاگ های برتر
      </h2>
      <div className="mx-auto mt-3 h-1 w-30 rounded-full bg-violet-600" />

      {!isLoading && !isError && sliderBlogs.length > 0 && (
        <div className="relative mt-10 px-10">
          <button onClick={() => slide(1)} className={`${btn} right-0`}>
            <img src={Right} className="m-auto" />
          </button>
          <button onClick={() => slide(-1)} className={`${btn} left-0`}>
            <img src={Left} className="m-auto" />
          </button>

          <div
            ref={track}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sliderBlogs.map((b) => (
              <a
                key={b.id}
                href={b.href}
                className="flex shrink-0 text-default-black basis-[85%] snap-start flex-col items-center rounded-[2.5rem] bg-neutral-50 px-4 pb-8 pt-10 shadow-[0_0_30px_rgba(108,77,230,0.25)] sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)]"
              >
                <div className="relative">
                  <div className="relative">
                    <img
                      src={b.currentImageAddressTumb || b.currentImageAddress}
                      alt={b.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextElementSibling.style.display =
                          "flex";
                      }}
                      className="h-36 w-36 object-contain"
                    />

                    <div className="hidden h-36 w-36 items-center justify-center rounded-2xl bg-violet-100 text-sm font-bold text-violet-700">
                      تصویر موجود نیست
                    </div>
                  </div>
                </div>

                <h3 className="mt-8 text-center text-black  font-extrabold">
                  {b.title}
                </h3>
                <p className="mt-4 flex flex-wrap justify-center gap-x-4 text-xs text-neutral-600">
                  <span>{b.addUserFullNAme}</span>

                  <span className="flex items-center gap-1.5">
                    {new Date(b.insertDate).toLocaleDateString("fa-IR")}
                    <img src={Date2} alt="" className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-1.5">
                    {b.currentView} بازدید
                    <img src={eye2} alt="" className="h-3 w-4" />
                  </span>
                </p>
              </a>
            ))}
          </div>
        </div>
      )}
      {!isLoading && !isError && sliderBlogs.length === 0 && (
        <p className="py-10 text-center text-gray-500">
          در حال حاضر بلاگی برای نمایش وجود ندارد.
        </p>
      )}
    </section>
  );
};

export default CourseDetailSlider;
