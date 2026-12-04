
import { Eye, CalendarDays } from "lucide-react";
import coursePlaceholder from "../../assets/images/Rectangl.svg";
import { useNavigate } from "react-router-dom";
import { T, useLanguageSwitcher } from "@magic-translate/react";

const toEnglishDigits = (value) => {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => persianDigits.indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => arabicDigits.indexOf(digit));
};

const BlogCard = ({ course }) => {
  const navigate = useNavigate();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const rawImage =
    course?.currentImageAddress || course?.currentImageAddressTumb;

  const imageUrl =
    rawImage &&
    (rawImage.startsWith("http://") || rawImage.startsWith("https://"))
      ? rawImage
      : coursePlaceholder;

  const views = course?.currentView ?? course?.views ?? 1200;

  const date = course?.lastUpdate
    ? isRtl
      ? course.lastUpdate
      : toEnglishDigits(course.lastUpdate)
    : isRtl
      ? "۱۸ آذر ۱۴۰۴"
      : "December 9, 2025";

  const author = course?.addUserFullName
    ? course.addUserFullName
    : isRtl
      ? "مدرس دوره"
      : "Course Instructor";

  const formattedViews = new Intl.NumberFormat(
    isRtl ? "fa-IR" : "en-US"
  ).format(views);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      onClick={() => navigate(`/blog-detail/${course?.id}`)}
      className="w-full max-w-[400px] cursor-pointer rounded-[32px] bg-default-light p-4 shadow-[0_0_25px_rgba(124,58,237,0.12)] transition duration-300 hover:-translate-y-1"
    >
      <div className="flex h-[200px] items-center justify-center">
        <img
          src={imageUrl}
          alt={course?.title || (isRtl ? "تصویر بلاگ" : "Blog Image")}
          className="h-[150px] w-[180px] object-contain"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = coursePlaceholder;
          }}
        />
      </div>

      <div className="mt-2 flex justify-center">
        <h3 className="line-clamp-1 text-center text-md font-[KalamehNumberBold] text-default-black">
          <T key={`${currentLanguage}-${course?.title}`}>
            {course?.title}
          </T>
        </h3>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3 text-[15px] text-dark-gray">
        <span className="whitespace-nowrap">
          {isRtl ? (
            author
          ) : (
            <T key={`${currentLanguage}-${author}`}>
              {author}
            </T>
          )}
        </span>

        <div className="flex items-center gap-1 whitespace-nowrap">
          <CalendarDays size={17} />
          <span>{date}</span>
        </div>

        <div
          className="flex items-center gap-1 whitespace-nowrap"
          dir="ltr"
        >
          <Eye size={18} />
          <span>{formattedViews}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;