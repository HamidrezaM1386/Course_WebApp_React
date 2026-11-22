import { Clock3, Link, Users } from "lucide-react";
import coursePlaceholder from "../../assets/images/Rectangle.svg";
import FavoriteCourseButton from "../common/FavoriteCourseButton";
<<<<<<< HEAD
import { useNavigate } from "react-router-dom";
=======
import ReserveCourseButton from "../common/ReserveCourseButton";
>>>>>>> 612484d2bd9b57a792d9abed1c4e4b2d3462dc17

const CourseCard = ({ course }) => {
  // const navigate = useNavigate();
  const formatPrice = (price) => new Intl.NumberFormat("fa-IR").format(price);

  const rawImage = course?.tumbImageAddress || course?.imageAddress;
  const imageUrl =
    rawImage &&
    (rawImage.startsWith("http://") || rawImage.startsWith("https://"))
      ? rawImage
      : coursePlaceholder;

  const cost = course?.cost ?? 0;
  // console.log("COURSE DATA:",course);
  return (
    <div className="w-full max-w-[370px] min-w-0 overflow-hidden rounded-[24px] bg-default-light p-3 shadow-3xl transition hover:-translate-y-1">
      <div className="flex h-[115px] items-center justify-center">
        <button
          type="button"
          onClick={() => navigate(`/courses/${course.courseId || course.id}`)}
          className="cursor-pointer"
        >
          <img
            src={imageUrl || coursePlaceholder}
            alt={course.title}
            className="h-[94px] w-[120px] object-contain"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = coursePlaceholder;
            }}
          />
        </button>
      </div>

      <div className="px-5 flex items-center justify-between flex-row">
        <div className="flex items-start flex-col gap-2">
          <h3 className="truncate text-sm font-[KalamehNumberBold] text-default-black">
            {course.title}
          </h3>
          <div className="bg-purple-primary w-[90px] h-1 shadow-3xl rounded-full" />
          <p className="mt-2 line-clamp-2 min-h-8 text-xs text-dark-gray font-bold">
            {course.teacherName}
          </p>
        </div>
        <img src="src/assets/icon/courses/shape_61 (1).svg" alt="" />
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-background-default px-2 py-2 text-[12px] text-default-black shadow-3xl">
        <div className="flex items-center gap-1">
          <img
            src="src/assets/icon/courses/course.svg"
            alt=""
            className="w-6"
          />
          <span>{5 + " درس"}</span>
        </div>

        <div className="flex items-center gap-1">
          <Clock3 size={18} />
          <span>{20 + " ساعت"}</span>
        </div>

        <div className="flex items-center gap-1">
          <Users size={18} />
          <span>{course.capacity + " دانش آموز"}</span>
        </div>
      </div>

      <div dir="ltr" className="mt-3 px-2 flex items-center justify-between">
        <div className="flex items-center gap-1">
<<<<<<< HEAD
          <div
            type="button"
            aria-label="افزودن به سبد خرید"
            className="flex size-8 items-center justify-center rounded-md bg-purple-primary cursor-pointer"
          >
            <img
              src="src/assets/icon/courses/shopping basket.svg"
              alt="افزودن به سبد خرید"
              className="cursor-pointer"
            />
          </div>

=======
          <ReserveCourseButton
            courseId={course.courseId || course.id}
            iconSrc="src/assets/icon/courses/shopping basket.svg"
            className="flex size-8 items-center justify-center rounded-md bg-purple-primary cursor-pointer"
          />
>>>>>>> 612484d2bd9b57a792d9abed1c4e4b2d3462dc17
          <FavoriteCourseButton
            courseId={course.courseId || course.id}
            iconSrc="src/assets/icon/courses/favourite.svg"
            className="flex size-8 items-center justify-center rounded-md border-2 border-purple-primary cursor-pointer"
          />
        </div>

        <div className="text-left">
          <div>
            <span className="text-xs text-dark-gray block">قیمت دوره:</span>
            <span className="font-bold text-purple-primary text-sm">
              {cost === 0 ? "رایگان" : `${formatPrice(cost)} تومان`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
