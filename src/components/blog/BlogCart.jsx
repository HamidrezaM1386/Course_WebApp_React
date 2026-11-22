import { Eye, CalendarDays } from "lucide-react";
import coursePlaceholder from "../../assets/images/Rectangl.svg";
  import { useNavigate } from "react-router-dom";
const BlogCard = ({ course }) => {
  const rawImage =
    course?.currentImageAddress || course?.currentImageAddressTumb;

  const imageUrl =
    rawImage &&
    (rawImage.startsWith("http://") || rawImage.startsWith("https://"))
      ? rawImage
      : coursePlaceholder;

  const views = course?.currentView ?? course?.views ?? 1200;

   const navigate = useNavigate();
  const date = course?.lastUpdate || "۱۸ آذر ۱۴۰۴";

  return (
    <div
      onClick={() => navigate(`/blog-detail/${course?.id}`)}
      className="w-full max-w-[450px] rounded-[32px] bg-default-light p-4 shadow-[0_0_25px_rgba(124,58,237,0.12)] transition duration-300 hover:-translate-y-1 cursor-pointer"
    >
      <div className="flex h-[200px] items-center justify-center">
        <img
          src={imageUrl}
          alt={course?.title || "تصویر دوره"}
          className="h-[150px] w-[180px] object-contain"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = coursePlaceholder;
          }}
        />
      </div>

      <div className="mt-2 flex justify-center">
        <h3 className="line-clamp-1 text-center text-md font-[KalamehNumberBold] text-default-black">
          {course?.title}
        </h3>
      </div>

      <div
        dir="rtl"
        className="mt-4 flex items-center justify-center gap-3 text-[15px] text-dark-gray"
      >
        <span className="whitespace-nowrap">
          {course?.addUserFullName || "مدرس دوره"}
        </span>

        <div className="flex items-center gap-1 whitespace-nowrap">
          <CalendarDays size={17} />
          <span>{date}</span>
        </div>

        <div className="flex items-center gap-1 whitespace-nowrap">
          <Eye size={18} />
          <span>{new Intl.NumberFormat("fa-IR").format(views)}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
