import { Link } from "react-router-dom";
import LinkNav from "./LinkNav";
import navLinks from "./NavLinks";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { getCoursesWithPagination } from "../../service/Course";
import { useLanguageSwitcher, T } from "@magic-translate/react";
import { useLanguage } from "../../context/LanguageProvider";

const normalize = (text = "") =>
  text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\s\u200c]+/g, " ")
    .trim();

const searchCourses = async (query) => {
  const courses = [];

  for (let page = 1; ; page += 1) {
    const { courseFilterDtos, totalCount } = await getCoursesWithPagination({
      PageNumber: page,
      RowsOfPage: 100,
      Query: query,
    });

    courses.push(...courseFilterDtos);

    if (!courseFilterDtos.length || courses.length >= totalCount) break;
  }

  return courses.filter(({ title, technologyList }) =>
    normalize(`${title ?? ""} ${technologyList ?? ""}`).includes(query),
  );
};

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark",
  );
  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const { isLoggedIn } = useAuth();
  const { setLanguage, currentLanguage } = useLanguageSwitcher();
  const { changeLanguage } = useLanguage();

  const isRtl = currentLanguage === "fa";
  const query = normalize(search);
  const isTyping = query !== debouncedSearch;

  const handleLanguageChange = () => {
    const nextLanguage = currentLanguage === "fa" ? "en" : "fa";

    setLanguage(nextLanguage);
    changeLanguage(nextLanguage);
  };

  useEffect(() => {
    if (!showSearch || !query) return;

    const timeout = setTimeout(() => setDebouncedSearch(query), 300);

    return () => clearTimeout(timeout);
  }, [showSearch, query]);

  const {
    data: results = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["navbar-search-courses", debouncedSearch],
    queryFn: () => searchCourses(debouncedSearch),
    enabled: showSearch && Boolean(query) && !isTyping,
  });

  const closeSearch = () => {
    setShowSearch(false);
    setSearch("");
    setDebouncedSearch("");
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav dir={isRtl ? "rtl" : "ltr"} className="w-full px-4 lg:px-8">
      <div className="w-full max-w-[1028px] h-16 mx-auto mt-3 px-4 flex items-center justify-between gap-4 lg:gap-8 bg-default-light shadow-3xl rounded-full">
        <Link to={"/"}>
          <div className="flex items-center gap-3 cursor-pointer">
            <img
              src="src/assets/icon/header/Logo.png"
              alt="آکادمی کد نویسی بحر"
              className="w-11.5 h-12"
            />
            <span className="font-bold text-purple-primary text-xl">
              {currentLanguage === "fa"
                ? "آکادمی کد نویسی بحر"
                : "Bahr Coding Academy"}
            </span>
          </div>
        </Link>

        <ul className="flex items-center gap-8 text-default-black font-medium text-sm">
          {navLinks.map((item) => (
            <LinkNav key={item.id} title={item.title} path={item.path} />
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            const nextLanguage = currentLanguage === "fa" ? "en" : "fa";
            setLanguage(nextLanguage);
            changeLanguage(nextLanguage);
          }}
          className="
    group relative
    flex items-center justify-center gap-2
    px-3 py-1.5
    rounded-full
    bg-purple-primary
    text-white text-sm font-semibold
    cursor-pointer
    transition-colors duration-200
    hover:bg-purple-700
    active:bg-purple-800
  "
        >
          <span className="flex items-center gap-2">
            <span
              className="
    text-base
    transition-transform duration-700 ease-in-out
    group-hover:rotate-[360deg]
  "
            >
              🌐
            </span>

            <span>{currentLanguage === "fa" ? "English" : "فارسی"}</span>
          </span>
        </button>
        <div className="flex justify-center gap-3">
          <button className="hover:opacity-80 transition-opacity cursor-pointer">
            <img
              src="src/assets/icon/header/notification.png"
              alt="اعلانات"
              className="w-5 h-5"
            />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img
              src="src/assets/icon/header/Dark_Mode_Icon.png"
              alt="دارک مود & لایت مود"
              className="w-5 h-5"
            />
          </button>

          <button
            onClick={() => setShowSearch(true)}
            className="hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img
              src="src/assets/icon/header/search-icon.png"
              alt="جست‌جو"
              className="w-5 h-5"
            />
          </button>

          {showSearch && (
            <div
              onClick={closeSearch}
              className="fixed inset-0 z-50 bg-default-black/20 backdrop-blur-sm flex items-center justify-center px-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl bg-default-light rounded-2xl p-4 shadow-3xl"
              >
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") closeSearch();
                  }}
                  aria-label="جست‌وجوی دوره‌ها"
                  placeholder="چی می‌خوای پیدا کنی؟"
                  autoFocus
                  className="w-full px-5 py-4 rounded-xl outline-none border border-light-gray text-default-black bg-default-light"
                />

                {query && (
                  <div
                    className="mt-3 text-sm text-default-black"
                    aria-live="polite"
                  >
                    {isTyping || isLoading ? (
                      <p>در حال دریافت دوره‌ها...</p>
                    ) : isError ? (
                      <p>دریافت دوره‌ها ناموفق بود.</p>
                    ) : results.length ? (
                      <ul className="max-h-64 overflow-y-auto divide-y divide-light-gray">
                        {results.map((course) => (
                          <li key={course.courseId}>
                            <Link
                              to={`/courses/${course.courseId}`}
                              onClick={closeSearch}
                              className="block rounded-lg px-3 py-2 hover:bg-light-gray/30 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-primary"
                            >
                              <p className="font-medium">{course.title}</p>

                              {course.teacherName && (
                                <p className="mt-1 text-xs text-medium-gray">
                                  {course.teacherName}
                                </p>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>دوره‌ای پیدا نشد.</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {isLoggedIn ? (
            <Link to={"/dashboard"}>
              <button className="bg-purple-primary text-white px-6 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-opacity whitespace-nowrap shadow-md shadow-purple-primary cursor-pointer">
                <T>حساب کاربری</T>
              </button>
            </Link>
          ) : (
            <Link to={"/login"}>
              <button className="bg-purple-primary text-white px-6 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-opacity whitespace-nowrap shadow-md shadow-purple-primary cursor-pointer">
                <T>ورود / ثبت نام</T>
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
