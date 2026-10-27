import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useCourseContext } from "../../context/ContextCourse";

const TopMainCourse = () => {
  const { searchText, setSearchText, sortBy, setSortBy } = useCourseContext();

  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    {
      label: "ارزان ترین",
      value: "cheapest",
    },
    {
      label: "گران ترین",
      value: "most-expensive",
    },
    {
      label: "محبوب ترین",
      value: "most-liked",
    },
    {
      label: "پر بازدید ترین",
      value: "most-viewed",
    },
  ];

  const selectedCategory =
    categories.find((category) => category.value === sortBy)?.label ??
    "مرتب سازی";

  const handleSelectCategory = (category) => {
    setSortBy(category.value);
    setIsOpen(false);
  };

  return (
    <>
      <div className="w-full h-30 flex items-center justify-center flex-row gap-3">
        {/* Search bar */}
        <div className="w-[980px] h-[64px] relative flex items-center justify-center">
          <img
            src="src/assets/icon/courses/search-01-stroke-rounded 3.svg"
            className="absolute right-4"
            alt="search icon"
          />

          <input
            type="search"
            placeholder="چی میخوای یاد بگیری؟"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            className="text-default-black text-start bg-default-light shadow-3xl w-full h-16 rounded-2xl px-12 focus:outline-none "
          />
        </div>

        {/* Sort bar */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-expanded={isOpen}
            aria-controls="course-sort-options"
            className="w-[159px] h-[68px] bg-default-light shadow-3xl rounded-2xl flex items-center justify-center gap-3 cursor-pointer select-none transition-all duration-200 hover:opacity-90"
          >
            <ChevronDown
              size={20}
              className={`text-md-gray transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />

            <span className="text-md-gray text-sm font-medium">
              {selectedCategory}
            </span>
          </button>

          {isOpen && (
            <div
              id="course-sort-options"
              className="absolute top-[76px] right-0 w-[159px] bg-default-light shadow-3xl rounded-2xl p-2 z-50 flex flex-col gap-1 border border-light-gray/20 animate-in fade-in duration-150"
            >
              {categories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  aria-pressed={sortBy === category.value}
                  className={`w-full text-right px-3 py-2 text-sm rounded-xl transition-colors cursor-pointer ${
                    sortBy === category.value
                      ? "bg-purple-primary/10 text-purple-primary font-bold"
                      : "text-md-gray hover:bg-medium-gray/10 hover:text-default-black"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TopMainCourse;
