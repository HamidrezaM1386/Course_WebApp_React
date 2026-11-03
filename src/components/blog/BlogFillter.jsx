import { useEffect, useState } from "react";
import { Filter, ChevronDown } from "lucide-react";
import { useBlogContext } from "../../context/ContextBlog";

const BlogFillter = ({ onFiltersChange }) => {
  const {
    technologies,
    teachers: apiTeachers,
    updateFilter,
  } = useBlogContext();

  const [categories, setCategories] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [priceType, setPriceType] = useState("free");

  const [categoryOpen, setCategoryOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [teacherOpen, setTeacherOpen] = useState(true);

  const [showCategories, setShowCategories] = useState(false);
  const [showTeachers, setShowTeachers] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const categoryList = technologies ?? [];
  const teacherList = apiTeachers ?? [];

  const maxLimit = 10000000;

  const minPercent = (minPrice / maxLimit) * 100;
  const maxPercent = (maxPrice / maxLimit) * 100;

  const formatPrice = (price) => new Intl.NumberFormat("fa-IR").format(price);

  const changeCategory = (itemId) => {
    setCategories((prev) =>
      prev.includes(itemId)
        ? prev.filter((value) => value !== itemId)
        : [...prev, itemId],
    );
  };

  const changeTeacher = (teacherId) => {
    setTeachers((prev) =>
      prev.includes(teacherId)
        ? prev.filter((value) => value !== teacherId)
        : [...prev, teacherId],
    );
  };

  useEffect(() => {
    onFiltersChange?.({
      categories,
      teachers,
      minPrice,
      maxPrice,
      priceType,
    });

    updateFilter({
      ListTech: categories.length > 0 ? categories : undefined,
      TechCount: categories.length > 0 ? categories.length : undefined,

      CostDown:
        priceType === "free" ? 0 : priceType === "paid" ? minPrice : undefined,

      CostUp:
        priceType === "free" ? 0 : priceType === "paid" ? maxPrice : undefined,
    });
  }, [
    categories,
    teachers,
    minPrice,
    maxPrice,
    priceType,
    onFiltersChange,
    updateFilter,
  ]);

  return (
    <section className="relative z-20 w-full min-w-0 overflow-hidden rounded-[20px] bg-default-light text-default-black shadow-3xl lg:absolute lg:right-0 lg:top-0 lg:mx-8 lg:w-[296px] lg:max-w-[280px] lg:rounded-[24px]">
      <div className="p-3 pb-0 lg:p-3">
        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          aria-expanded={mobileOpen}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-light-gray text-sm text-purple-primary shadow-sm cursor-pointer lg:h-10"
        >
          فیلتر
          <Filter size={17} />
          <ChevronDown
            size={16}
            className={`transition-transform lg:hidden ${mobileOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div className={`${mobileOpen ? "block" : "hidden"} lg:block`}>
        <div className="px-3 pb-3 lg:p-3">
          <section className="mt-3 px-2 lg:mt-6">
            <button
              type="button"
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex w-full items-center justify-between py-2 text-sm text-dark-gray cursor-pointer"
            >
              دسته بندی
              <ChevronDown
                size={17}
                className={categoryOpen ? "" : "rotate-90"}
              />
            </button>

            {categoryOpen && (
              <div className="mt-3 space-y-3">
                {(showCategories ? categoryList : categoryList.slice(0, 4)).map(
                  (item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-2 text-sm text-dark-gray"
                    >
                      <input
                        type="checkbox"
                        checked={categories.includes(item.id)}
                        onChange={() => changeCategory(item.id)}
                        className="size-[18px] accent-purple-primary cursor-pointer"
                      />
                      {item.techName}
                    </label>
                  ),
                )}

                <button
                  type="button"
                  onClick={() => setShowCategories(!showCategories)}
                  className="text-sm text-purple-primary cursor-pointer"
                >
                  {showCategories ? "مشاهده کمتر" : "مشاهده بیشتر"}
                </button>
              </div>
            )}
          </section>

          <section className="mt-3 px-2">
            <button
              type="button"
              onClick={() => setPriceOpen(!priceOpen)}
              className="flex w-full items-center justify-between py-2 text-sm text-dark-gray cursor-pointer"
            >
              قیمت
              <ChevronDown size={17} className={priceOpen ? "" : "rotate-90"} />
            </button>

            {priceOpen && (
              <div className="mt-4">
                <div className="mb-3 flex items-center justify-between gap-2 text-[10px] text-dark-gray">
                  <span>از {formatPrice(minPrice)} تومان</span>
                  <span>تا {formatPrice(maxPrice)} تومان</span>
                </div>

                <div className="relative mx-1 h-5">
                  <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-medium-gray" />

                  <div
                    className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-purple-primary"
                    style={{
                      left: `${minPercent}%`,
                      width: `${maxPercent - minPercent}%`,
                    }}
                  />

                  <input
                    type="range"
                    min="0"
                    max={maxLimit}
                    step="50000"
                    value={minPrice}
                    aria-label="حداقل قیمت"
                    onChange={(e) =>
                      setMinPrice(Math.min(Number(e.target.value), maxPrice))
                    }
                    className="absolute inset-0 z-20 h-5 w-full cursor-pointer appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[10px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-purple-primary [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-[10px] [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-purple-primary"
                    dir="ltr"
                  />

                  <input
                    type="range"
                    min="0"
                    max={maxLimit}
                    step="50000"
                    value={maxPrice}
                    aria-label="حداکثر قیمت"
                    onChange={(e) =>
                      setMaxPrice(Math.max(Number(e.target.value), minPrice))
                    }
                    className="absolute inset-0 z-10 h-5 w-full cursor-pointer appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-purple-primary [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-purple-primary"
                    style={{ direction: "ltr" }}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <label className="flex cursor-pointer items-center gap-1 text-xs text-dark-gray">
                    همه
                    <input
                      type="checkbox"
                      checked={priceType === "all"}
                      onChange={() => setPriceType("all")}
                      className="size-[18px] accent-purple-primary"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center gap-1 text-xs text-dark-gray">
                    فقط پولی
                    <input
                      type="checkbox"
                      checked={priceType === "paid"}
                      onChange={() =>
                        setPriceType(priceType === "paid" ? "all" : "paid")
                      }
                      className="size-[18px] accent-purple-primary"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center gap-1 text-xs text-dark-gray">
                    فقط رایگان
                    <input
                      type="checkbox"
                      checked={priceType === "free"}
                      onChange={() =>
                        setPriceType(priceType === "free" ? "all" : "free")
                      }
                      className="size-[18px] accent-purple-primary"
                    />
                  </label>
                </div>
              </div>
            )}
          </section>
        </div>

        <div className="mt-3 border-t border-light-gray px-5 py-5">
          <button
            type="button"
            onClick={() => setTeacherOpen(!teacherOpen)}
            className="flex w-full items-center justify-between py-2 text-sm text-dark-gray cursor-pointer"
          >
            اساتید دوره
            <ChevronDown size={17} className={teacherOpen ? "" : "rotate-90"} />
          </button>

          {teacherOpen && (
            <div className="mt-3 space-y-3">
              {(showTeachers ? teacherList : teacherList.slice(0, 4)).map(
                (item) => (
                  <label
                    key={item.teacherId}
                    className="flex cursor-pointer items-center gap-2 text-sm text-dark-gray"
                  >
                    <input
                      type="checkbox"
                      checked={teachers.includes(item.teacherId)}
                      onChange={() => changeTeacher(item.teacherId)}
                      className="size-[18px] accent-purple-primary"
                    />
                    {item.fullName}
                  </label>
                ),
              )}

              <button
                type="button"
                onClick={() => setShowTeachers(!showTeachers)}
                className="text-sm text-purple-primary cursor-pointer"
              >
                {showTeachers ? "مشاهده کمتر" : "مشاهده بیشتر"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogFillter;
