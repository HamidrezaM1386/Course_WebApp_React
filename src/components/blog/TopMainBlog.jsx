import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useBlogContext } from "../../context/ContextBlog";
import { useLanguageSwitcher } from "@magic-translate/react";

const TopMainBlog = () => {
  const { searchText, setSearchText, sortBy, setSortBy } = useBlogContext();
  const { currentLanguage } = useLanguageSwitcher();

  const isRtl = currentLanguage === "fa";
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    {
      label: isRtl ? "ارزان ترین" : "Lowest Price",
      value: "cheapest",
    },
    {
      label: isRtl ? "گران ترین" : "Highest Price",
      value: "most-expensive",
    },
    {
      label: isRtl ? "محبوب ترین" : "Most Popular",
      value: "most-liked",
    },
    {
      label: isRtl ? "پر بازدید ترین" : "Most Viewed",
      value: "most-viewed",
    },
  ];

  const selectedCategory =
    categories.find((category) => category.value === sortBy)?.label ??
    (isRtl ? "مرتب سازی" : "Sort By");

  const handleSelectCategory = (category) => {
    setSortBy(category.value);
    setIsOpen(false);
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="flex w-full flex-col gap-3 py-3 sm:flex-row sm:items-center"
    >
      <div className="relative h-12 w-full sm:h-16">
        <img
          src="src/assets/icon/courses/search-01-stroke-rounded 3.svg"
          className={`absolute ${
            isRtl ? "right-4" : "left-4"
          } top-1/2 w-5 -translate-y-1/2`}
          alt="search icon"
        />

        <input
          type="search"
          placeholder={
            isRtl
              ? "چی میخوای یاد بگیری؟"
              : "What do you want to learn?"
          }
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          className="h-full w-full rounded-2xl bg-default-light px-12 text-start text-default-black shadow-3xl focus:outline-none"
        />
      </div>

      <div className="relative w-full sm:w-[159px] sm:shrink-0">
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          aria-controls="blog-sort-options"
          className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl bg-default-light shadow-3xl transition-all duration-200 hover:opacity-90 sm:h-16"
        >
          <ChevronDown
            size={20}
            className={`text-md-gray transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />

          <span className="text-sm font-medium text-md-gray">
            {selectedCategory}
          </span>
        </button>

        {isOpen && (
          <div
            id="blog-sort-options"
            className={`absolute ${
              isRtl ? "right-0" : "left-0"
            } top-[54px] z-50 flex w-full flex-col gap-1 rounded-2xl border border-light-gray/20 bg-default-light p-2 shadow-3xl animate-in fade-in duration-150 sm:top-[72px] sm:w-[159px]`}
          >
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleSelectCategory(category)}
                aria-pressed={sortBy === category.value}
                className={`w-full rounded-xl px-3 py-2 ${
                  isRtl ? "text-right" : "text-left"
                } text-sm transition-colors ${
                  sortBy === category.value
                    ? "bg-purple-primary/10 font-bold text-purple-primary"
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
  );
};

export default TopMainBlog;