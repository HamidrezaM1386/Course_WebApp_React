import Home from "../../assets/icon/course detail/Home.png";
import Group from "../../assets/icon/course detail/Group.png";
import DasteBandi from "../../assets/icon/course detail/DasteBandi.png";
import Date from "../../assets/icon/course detail/Date.png";
import Flag from "../../assets/icon/course detail/Flag.png";
import Dollar from "../../assets/icon/course detail/Dollar.png";
import Ostad from "../../assets/icon/course detail/Ostad.png";
import Hat from "../../assets/icon/course detail/Hat.png";
import Star from "../../assets/icon/course detail/Star.png";
import HalfStar from "../../assets/icon/course detail/HalfStar.png";
import Like from "../../assets/icon/course detail/Like.png";
import DissLike from "../../assets/icon/course detail/DissLike.png";
import ManPC from "../../assets/images/ManPC.png";
import GrayStar from "../../assets/icon/course detail/GrayStar.png";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../../service/api";
import { useParams, Link } from "react-router-dom";
import CourseDetailSlider from "./CourseDetailSlider";
import CourseComment from "../../pages/Comment/CourseComment"


const course = {
  title: "دوره تخصصی ری‌اکت جی اس",
  subtitle:
    "حدود 40 ساعت آموزش جامع و تخصصی ری اکت!  شما در دوره آموزش ری اکت ReactJS ، این کتابخانه قدرتمند و پر استفاده را جاوا اسکریپت را به صورت کاملا پروژه محور و کاربردی یاد میگیرید!",
  image: ManPC,
  students: 40,
  category: "فرانت اند",
  startDate: "۱۴۰۵/۰۶/۱۰",
  endDate: "۱۴۰۵/۰۹/۳۰",
  status: "در حال برگزاری",
  price: "۴,۵۰۰,۰۰۰",
  instructor: "محمدحسین بحرالعلومی",
  instructorDescription: "برنامه‌نویس حرفه‌ای و مدرس حوزه وب",
  rating: 3.5,
  ratingCount: 500,
  tags: ["فرانت اند", "فرانت اند", "فرانت اند"],
  description:
    "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از  طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و  سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه  درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با  نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان  خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید  داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات  پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
};

const formatRating = (rating) => {
  const value = Number(rating);

  if (!Number.isFinite(value)) return "0.0";

  return value.toFixed(1);
};

const getStarSrc = (n, rating) => {
  const value = Math.round(Number(rating) * 2) / 2;

  if (value >= n) return Star;
  if (value === n - 0.5) return HalfStar;

  return GrayStar;
};

const CourseDetail = () => {
 

  // States
  const [reaction, setReaction] = useState(null);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
 
  // Reaction
  const handleReaction = (type) => {
    if (reaction === type) {
      setReaction(null);

      if (type === "like") {
        setLikes(0);
      } else {
        setDislikes(0);
      }

      return;
    }

    setReaction(type);

    if (type === "like") {
      setLikes(1);
      setDislikes(0);
    } else {
      setDislikes(1);
      setLikes(0);
    }
  };

  // Course ID
  const { id } = useParams();

  console.log("COURSE ID:", id);

  // Get Course Details
  const {
    data: courseData,
    isLoading: loading,
    error: queryError,
  } = useQuery({
    queryKey: ["courseDetails", id],

    queryFn: async () => {
      const response = await api.get("/Home/GetCourseDetails", {
        params: {
          CourseId: id,
        },
      });

      return response.data;
    },

    enabled: !!id,
  });

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-bold">در حال دریافت اطلاعات دوره...</p>
      </div>
    );
  }

  // Error
  if (queryError) {
    return (
      <p>
        {queryError.response?.data?.message || "دریافت اطلاعات دوره ناموفق بود"}
      </p>
    );
  }

  if (!courseData) {
    return <p>اطلاعات دوره پیدا نشد.</p>;
  }

  // Course Information
  const details = [
    {
      icon: Group,
      label: "تعداد دانشجویان",
      value: courseData.studentCount,
    },
    {
      icon: DasteBandi,
      label: "دسته‌بندی",
      value: courseData.courseTech?.join("، ") || "نامشخص",
      pill: true,
    },
    {
      icon: Date,
      label: "تاریخ شروع و پایان دوره",
      value: `${courseData.startTime?.slice(0, 10)} تا ${courseData.endTime?.slice(0, 10)}`,
    },
    {
      icon: Flag,
      label: "وضعیت دوره",
      value: courseData.courseStatusName,
      outline: true,
    },
    {
      icon: Dollar,
      label: "قیمت",
      value: `${courseData.cost?.toLocaleString("fa-IR")} تومان`,
    },
  ];

  // بقیه کدهای قبلی صفحه و return اصلی JSX را اینجا نگه دار

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full mt-20 min-w-0 max-w-full  overflow-x-clip bg-background-default- px-4 py-6 text-default-black sm:px-6 lg:mt-20 lg:px-10 lg:py-10"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1440px]">
        <nav
          aria-label="مسیر صفحه"
          className="mb-6 flex w-full min-w-0 flex-wrap items-center justify-center gap-2 text-xs text-dark-gray sm:mb-8++"
        >
          <img src={Home} className="h-5 w-5 shrink-0 relative -top-1.25" />
          <Link to="/" className="text-base">
            خانه
          </Link>
          <span className="text-base"> &gt; </span>
          <Link to="/courses" className="text-base">
            محصولات
          </Link>
          <span className="text-base"> &gt; </span>
          <span className="font-semibold text-purple-primary text-base">
            جزئیات
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.58fr)] lg:gap-8 xl:gap-10">
          <section className="min-w-0">
            <header className="mb-5 sm:mb-7">
              <h1 className="text-xl font-bold leading-relaxed sm:text-2xl lg:text-[clamp(22px,2vw,32px)]">
                <span className="text-purple-color"> {courseData.title}</span>
              </h1>
              <p className="mt-2 text-justify text-xs leading-6 text-dark-gray sm:text-sm sm:leading-7">
                {courseData.miniDescribe}
              </p>
            </header>

            <div className="aspect-[1.35/1] w-full overflow-hidden rounded-2xl bg-purple-primary-bg sm:aspect-[1.55/1] lg:aspect-[1.65/1]">
              {courseData.imageAddress ? (
                <img
                  src={courseData.imageAddress}
                  alt={courseData.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextElementSibling.style.display = "flex";
                  }}
                  className="h-full w-full object-cover"
                />
              ) : null}

              <div
                className={`${
                  courseData.imageAddress ? "hidden" : "flex"
                } h-full w-full items-center justify-center bg-purple-primary-bg text-2xl font-bold text-violet-700`}
              >
                تصویر موجود نیست
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 ">
              <div className="flex flex-wrap items-center gap-2">
                {course.tags.map((tag, Index) => (
                  <span
                    key={`${tag}-${Index}`}
                    className="rounded-full border border-purple-secondary text-purple-color text-base max-sm:text-xs sm:px-4 sm:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs text-dark-gray">
                <button
                  type="button"
                  onClick={() => handleReaction("like")}
                  aria-label="پسندیدن دوره"
                  aria-pressed={reaction === "like"}
                  className={`flex items-center gap-1 transition ${
                    reaction === "like"
                      ? "text-green-500"
                      : "hover:text-green-500"
                  }`}
                >
                  <img
                    src={Like}
                    alt=""
                    className={`h-5 w-5 object-contain transition ${
                      reaction === "like"
                        ? "[filter:brightness(0)_saturate(100%)_invert(48%)_sepia(79%)_saturate(500%)_hue-rotate(85deg)]"
                        : ""
                    }`}
                  />
                  <span>{Number(courseData.likeCount || 0) + likes}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleReaction("dislike")}
                  aria-label="نپسندیدن دوره"
                  aria-pressed={reaction === "dislike"}
                  className={`flex items-center gap-1 transition ${
                    reaction === "dislike"
                      ? "text-red-500"
                      : "hover:text-red-500"
                  }`}
                >
                  <img
                    src={DissLike}
                    alt=""
                    className={`h-5 w-5 object-contain transition ${
                      reaction === "dislike"
                        ? "[filter:brightness(0)_saturate(100%)_invert(18%)_sepia(90%)_saturate(4000%)_hue-rotate(345deg)]"
                        : ""
                    }`}
                  />
                  <span>
                    {Number(courseData.dissLikeCount || 0) + dislikes}
                  </span>
                </button>
              </div>
            </div>
          </section>
          <aside className="flex min-w-0 flex-col gap-5 sm:gap-6">
            <section className=" min-w-0 w-full rounded-3xl bg-default-light px-4 py-6  border border-purple-primary-bg bg-default-light p-4 shadow-[0_8px_25px_rgba(98,70,223,0.12)] sm:px-7 sm:py-6 lg:col-span-2 lg:px-8 lg:py-10">
              <h2 className="mb-5 text-base font-bold text-purple-color sm:mb-6 sm:text-lg">
                مشخضات دوره{" "}
              </h2>

              <div className="space-y-5 sm:space-y-6">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="flex min-w-0 items-center gap-2 text-xs text-purple-color sm:gap-2.5 sm:text-sm">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-5 w-5 shrink-0 object-contain sm:h-6 sm:w-6"
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className=" shrink-0 text-[11px] font-medium text-default-black sm:text-sm">
                      {item.pill ? (
                        <span className=" inline-flex rounded-full bg-purple-secondary px-3 py-1 text-white ">
                          {item.value}
                        </span>
                      ) : item.outline ? (
                        <span className=" inline-flex rounded-full border border-purple-secondary px-3 py-1 text-purple-secondary">
                          {item.value}
                        </span>
                      ) : (
                        item.value
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-full bg-purple-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-purple-secondary
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-primary sm:mt-7"
              >
                خرید دوره
              </button>

              <div
                className="mt-4 flex items-center gap-3 rounded-full border border-light-gray bg-default-light p-2 shadow-[0_8px_25px_rgba(98,70,223,0.12)]
               sm:mt-5 sm:gap-4"
              >
                <img
                  src={Ostad}
                  alt="مدرس دوره"
                  className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-12 sm:w-12"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <img
                      src={Hat}
                      alt=""
                      className=" h-4 w-4 shrink-0 object-contain"
                    />
                    <p className="truncate text-[11px] font-bold text-purple-color sm:text-xs">
                      {courseData.teacherName}
                    </p>
                  </div>

                  <p className=" mt-1 line-clamp-2 text-[9px] leading-4 text-dark-gray sm:text-[10px]">
                    مدرس دوره آموزشی
                  </p>
                </div>
              </div>
            </section>

            <section
              dir="rtl"
              className="rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_0_20px_rgba(98,70,223,0.12)] sm:p-5"
            >
              <div className="grid grid-cols-2 items-start">
                <div className="flex flex-col items-start gap-8">
                  <h2 className="text-sm font-bold leading-7 text-purple-color sm:text-base">
                    امتیاز کاربران از دوره
                  </h2>
                  <div dir="ltr" className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((number) => (
                      <img
                        key={number}
                        src={getStarSrc(number, courseData.courseRate)}
                        alt=""
                        className="h-5 w-5 object-contain sm:h-6 sm:w-6"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-8">
                  <span className="text-sm font-medium text-purple-color sm:text-base">
                    امتیاز دهید
                  </span>

                  <p className="text-xs text-dark-gray sm:text-sm">
                    {formatRating(courseData.courseRate)} امتیاز{" "}
                  </p>
                </div>
              </div>
            </section>
          </aside>

          <section
            className="min-w-0 rounded-3xl bg-default-light px-4 py-6 shadow-[0_0_24px_rgba(98,70,223,0.06)]\
           sm:px-7 sm:py-8 lg:col-span-2 lg:px-8 lg:py-10 shadow-[0_0_15px_rgba(0,0,0,0.06)]"
          >
            <h2 className="mb-5 text-xl font-bold text-purple-color sm:mb-6 sm:text-2xl lg:text-3xl">
              توضیحات
            </h2>
            <p className="text-justify text-sm leading-8 text-dark-gray sm:text-base sm:leading-9">
              {courseData.describe}
            </p>
          </section>
        </div>
      </div>

     <CourseComment/>
      <CourseDetailSlider />
    </main>
  );
};

export default CourseDetail;
