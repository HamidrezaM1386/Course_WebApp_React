import Home from "../../assets/icon/course detail/Home.png";
import Group from "../../assets/icon/course detail/Group.png";
import DasteBandi from "../../assets/icon/course detail/DasteBandi.png";
import DateIcon from "../../assets/icon/course detail/Date.png";
import Flag from "../../assets/icon/course detail/Flag.png";
import Dollar from "../../assets/icon/course detail/Dollar.png";
import Ostad from "../../assets/icon/course detail/Ostad.png";
import Hat from "../../assets/icon/course detail/Hat.png";
import Star from "../../assets/icon/course detail/Star.png";
import HalfStar from "../../assets/icon/course detail/HalfStar.png";
import Like from "../../assets/icon/course detail/Like.png";
import DissLike from "../../assets/icon/course detail/DissLike.png";
import GrayStar from "../../assets/icon/course detail/GrayStar.png";

import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../service/api";
import { useParams, Link } from "react-router-dom";
import CourseDetailSlider from "./CourseDetailSlider";
import CourseComment from "../../pages/Comment/CourseComment";
import toast from "react-hot-toast";
import { T, useLanguageSwitcher } from "@magic-translate/react";
import CourseDetailSkeleton from "../../components/common/CourseDetailSkeleton";
// Convert API values to safe display text
const getDisplayText = (value) => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(getDisplayText).filter(Boolean).join(", ");
  }

  if (value && typeof value === "object") {
    return getDisplayText(
      value.tech ?? value.name ?? value.title ?? value.value ?? "",
    );
  }

  return "";
};

// Format Rating
const formatRating = (rating) => {
  const value = Number(rating);
  return Number.isFinite(value) ? value.toFixed(1) : "0.0";
};

// Get Star Image
const getStarSrc = (number, rating) => {
  const value = Number(rating);

  if (!Number.isFinite(value)) return GrayStar;
  if (value >= number) return Star;
  if (value > number - 1) return HalfStar;

  return GrayStar;
};

// Format Number
const formatNumber = (value, isRtl) => {
  return new Intl.NumberFormat(isRtl ? "fa-IR" : "en-US").format(
    Number(value) || 0,
  );
};

// Format Date
const formatDate = (value, isRtl) => {
  if (!value) return isRtl ? "نامشخص" : "Unknown";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return getDisplayText(value);
  }

  return new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
};

// Set Course Rating
const setCourseRating = (courseId, rateNumber) => {
  return api.post("/Course/SetCourseRating", undefined, {
    params: {
      CourseId: courseId,
      RateNumber: rateNumber,
    },
    transformRequest: [(data) => data],
  });
};

// Add Course Like
const addCourseLike = (courseId) => {
  return api.post("/Course/addCourseLike", undefined, {
    params: {
      CourseId: courseId,
    },
    transformRequest: [(data) => data],
  });
};

// Add Course Dislike
const addCourseDislike = (courseId) => {
  return api.post("/Course/AddCourseDissLike", undefined, {
    params: {
      CourseId: courseId,
    },
    transformRequest: [(data) => data],
  });
};

const CourseDetail = () => {
  const { id } = useParams();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const t = (fa, en) => (isRtl ? fa : en);

  const [reaction, setReaction] = useState(() => {
    const savedReaction = localStorage.getItem(`courseReaction-${id}`);
    return savedReaction || null;
  });

  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const [selectedRating, setSelectedRating] = useState(0);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReactionSubmitting, setIsReactionSubmitting] = useState(false);

  const queryClient = useQueryClient();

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

  // Load Saved Reaction
  useEffect(() => {
    if (!courseData) return;

    const savedReaction = localStorage.getItem(`courseReaction-${id}`);
    setReaction(savedReaction || null);
  }, [courseData, id]);

  // Reset Reaction Counts When Course Changes
  useEffect(() => {
    setLikes(0);
    setDislikes(0);
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div dir={isRtl ? "rtl" : "ltr"}>
        <CourseDetailSkeleton />
      </div>
    );
  }

  // Error
  if (queryError) {
    return (
      <p dir={isRtl ? "rtl" : "ltr"}>
        {getDisplayText(queryError.response?.data?.message) ||
          t(
            "دریافت اطلاعات دوره ناموفق بود",
            "Failed to load course information",
          )}
      </p>
    );
  }

  // No Course Data
  if (!courseData || typeof courseData !== "object") {
    return (
      <p dir={isRtl ? "rtl" : "ltr"}>
        {t("اطلاعات دوره پیدا نشد.", "Course information was not found.")}
      </p>
    );
  }

  // Safely extract course technologies
  const courseTechList = (
    Array.isArray(courseData.courseTech) ? courseData.courseTech : []
  )
    .map(getDisplayText)
    .filter(Boolean);

  // Safely extract API text fields
  const courseTitle = getDisplayText(courseData.title);
  const courseMiniDescribe = getDisplayText(courseData.miniDescribe);
  const courseStatus = getDisplayText(courseData.courseStatusName);
  const teacherName = getDisplayText(courseData.teacherName);
  const courseDescription = getDisplayText(courseData.describe);

  // Course Details Data
  const details = [
    {
      icon: Group,
      label: t("تعداد دانشجویان", "Students"),
      value: formatNumber(courseData.studentCount, isRtl),
    },
    {
      icon: DasteBandi,
      label: t("دسته‌بندی", "Category"),
      value: courseTechList.join(isRtl ? "، " : ", ") || t("نامشخص", "Unknown"),
      pill: true,
    },
    {
      icon: DateIcon,
      label: t("تاریخ شروع و پایان دوره", "Course Start and End Date"),
      value: `${formatDate(courseData.startTime, isRtl)} ${t(
        "تا",
        "to",
      )} ${formatDate(courseData.endTime, isRtl)}`,
    },
    {
      icon: Flag,
      label: t("وضعیت دوره", "Course Status"),
      value: courseStatus || t("نامشخص", "Unknown"),
      outline: true,
      apiText: true,
    },
    {
      icon: Dollar,
      label: t("قیمت", "Price"),
      value: `${formatNumber(courseData.cost, isRtl)} ${t("تومان", "Toman")}`,
    },
  ];

  // Handle Like / Dislike
  const handleReaction = async (type) => {
    if (reaction === type || isReactionSubmitting) return;

    try {
      setIsReactionSubmitting(true);

      if (type === "like") {
        await addCourseLike(id);
      } else {
        await addCourseDislike(id);
      }

      setReaction(type);
      localStorage.setItem(`courseReaction-${id}`, type);

      await queryClient.invalidateQueries({
        queryKey: ["courseDetails", id],
      });

      toast.success(t("نظر شما ثبت شد", "Your reaction has been submitted"));
    } catch (error) {
      toast.error(
        getDisplayText(error.response?.data?.message) ||
          t("ثبت واکنش ناموفق بود", "Failed to submit your reaction"),
      );
    } finally {
      setIsReactionSubmitting(false);
    }
  };

  // Handle Rating
  const handleRating = async (rating) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error(
        t(
          "برای ثبت امتیاز ابتدا وارد حساب کاربری شوید",
          "Please log in to rate this course",
        ),
      );

      setIsRatingModalOpen(false);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await setCourseRating(id, rating);

      if (response.data.success) {
        setSelectedRating(rating);
        setIsRatingModalOpen(false);

        toast.success(
          t(
            "امتیاز شما با موفقیت ثبت شد",
            "Your rating has been submitted successfully",
          ),
        );

        await queryClient.invalidateQueries({
          queryKey: ["courseDetails", id],
        });
      } else {
        toast.error(
          getDisplayText(response.data.message) ||
            t("ثبت امتیاز ناموفق بود", "Failed to submit rating"),
        );
      }
    } catch (error) {
      toast.error(
        getDisplayText(error.response?.data?.message) ||
          t("ثبت امتیاز ناموفق بود", "Failed to submit rating"),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="mt-20 min-h-screen w-full min-w-0 max-w-full overflow-x-clip bg-background-default- px-4 py-6 text-default-black sm:px-6 lg:mt-20 lg:px-10 lg:py-10"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1440px]">
        {/* Breadcrumb */}
        <nav
          aria-label={t("مسیر صفحه", "Breadcrumb")}
          className="mb-6 flex w-full min-w-0 flex-wrap items-center justify-center gap-2 text-xs text-dark-gray sm:mb-8"
        >
          <img
            src={Home}
            alt=""
            className="relative -top-1.25 h-5 w-5 shrink-0"
          />

          <Link to="/" className="text-base">
            {t("خانه", "Home")}
          </Link>

          <span className="text-base">&gt;</span>

          <Link to="/courses" className="text-base">
            {t("دوره‌ها", "Courses")}
          </Link>

          <span className="text-base">&gt;</span>

          <span className="text-base font-semibold text-purple-primary">
            {t("جزئیات", "Details")}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.58fr)] lg:gap-8 xl:gap-10">
          {/* Main Course Content */}
          <section className="min-w-0">
            <header className="mb-5 sm:mb-7">
              <h1 className="text-xl font-bold leading-relaxed sm:text-2xl lg:text-[clamp(22px,2vw,32px)]">
                <span className="text-purple-color">
                  <T key={`${currentLanguage}-${courseTitle}`}>{courseTitle}</T>
                </span>
              </h1>

              <p className="mt-2 text-justify text-xs leading-6 text-dark-gray sm:text-sm sm:leading-7">
                <T key={`${currentLanguage}-${courseMiniDescribe}`}>
                  {courseMiniDescribe}
                </T>
              </p>
            </header>

            {/* Course Image */}
            <div className="aspect-[1.35/1] w-full overflow-hidden rounded-2xl bg-purple-primary-bg sm:aspect-[1.55/1] lg:aspect-[1.65/1]">
              {courseData.imageAddress ? (
                <img
                  src={courseData.imageAddress}
                  alt={courseTitle}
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
                {t("تصویر موجود نیست", "No image available")}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {courseTechList.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="rounded-full border border-purple-secondary px-3 py-1 text-base text-purple-color max-sm:text-xs sm:px-4 sm:text-xs"
                  >
                    <T key={`${currentLanguage}-${tag}`}>{tag}</T>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs text-dark-gray">
                {/* Like */}
                <button
                  type="button"
                  disabled={isReactionSubmitting}
                  onClick={() => handleReaction("like")}
                  aria-label={t("پسندیدن دوره", "Like course")}
                  aria-pressed={reaction === "like"}
                  className={`group flex items-center gap-1 transition ${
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
                        : "group-hover:[filter:brightness(0)_saturate(100%)_invert(48%)_sepia(79%)_saturate(500%)_hue-rotate(85deg)]"
                    }`}
                  />

                  <span>
                    {formatNumber(
                      Number(courseData.likeCount || 0) + likes,
                      isRtl,
                    )}
                  </span>
                </button>

                {/* Dislike */}
                <button
                  type="button"
                  disabled={isReactionSubmitting}
                  onClick={() => handleReaction("dislike")}
                  aria-label={t("نپسندیدن دوره", "Dislike course")}
                  aria-pressed={reaction === "dislike"}
                  className={`group flex items-center gap-1 transition ${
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
                        : "group-hover:[filter:brightness(0)_saturate(100%)_invert(18%)_sepia(90%)_saturate(4000%)_hue-rotate(345deg)]"
                    }`}
                  />

                  <span>
                    {formatNumber(
                      Number(courseData.dissLikeCount || 0) + dislikes,
                      isRtl,
                    )}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="flex min-w-0 flex-col gap-5 sm:gap-6">
            {/* Course Information */}
            <section className="min-w-0 w-full rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_8px_25px_rgba(98,70,223,0.12)] sm:px-7 sm:py-6 lg:col-span-2 lg:px-8 lg:py-10">
              <h2 className="mb-5 text-base font-bold text-purple-color sm:mb-6 sm:text-lg">
                {t("مشخصات دوره", "Course Details")}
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

                    <span className="shrink-0 text-[11px] font-medium text-default-black sm:text-sm">
                      {item.pill ? (
                        <span className="inline-flex rounded-full bg-purple-secondary px-3 py-1 text-white">
                          {item.value}
                        </span>
                      ) : item.outline ? (
                        <span className="inline-flex rounded-full border border-purple-secondary px-3 py-1 text-purple-secondary">
                          <T key={`${currentLanguage}-${item.value}`}>
                            {item.value}
                          </T>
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
                className="mt-6 w-full rounded-full bg-purple-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-purple-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-primary sm:mt-7"
              >
                {t("خرید دوره", "Buy Course")}
              </button>

              {/* Teacher */}
              <div className="mt-4 flex items-center gap-3 rounded-full border border-light-gray bg-default-light p-2 shadow-[0_8px_25px_rgba(98,70,223,0.12)] sm:mt-5 sm:gap-4">
                <img
                  src={Ostad}
                  alt={t("مدرس دوره", "Course Instructor")}
                  className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-12 sm:w-12"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <img
                      src={Hat}
                      alt=""
                      className="h-4 w-4 shrink-0 object-contain"
                    />

                    <p className="truncate text-[11px] font-bold text-purple-color sm:text-xs">
                      <T key={`${currentLanguage}-${teacherName}`}>
                        {teacherName}
                      </T>
                    </p>
                  </div>

                  <p className="mt-1 line-clamp-2 text-[9px] leading-4 text-dark-gray sm:text-[10px]">
                    {t("مدرس دوره آموزشی", "Course Instructor")}
                  </p>
                </div>
              </div>
            </section>

            {/* Rating */}
            <section className="rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_0_20px_rgba(98,70,223,0.12)] sm:p-5">
              <div className="grid grid-cols-2 items-start">
                <div className="flex flex-col items-start gap-8">
                  <h2 className="text-sm font-bold leading-7 text-purple-color sm:text-base">
                    {t("امتیاز کاربران از دوره", "User Course Rating")}
                  </h2>

                  <div dir="ltr" className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((number) => (
                      <img
                        key={number}
                        src={getStarSrc(number, courseData.courseRate)}
                        alt=""
                        onClick={() => {
                          const token = localStorage.getItem("token");

                          if (!token) {
                            toast.error(
                              t(
                                "برای ثبت امتیاز ابتدا وارد حساب کاربری شوید",
                                "Please log in to rate this course",
                              ),
                            );
                            return;
                          }

                          setSelectedRating(number);
                          setIsRatingModalOpen(true);
                        }}
                        className="h-5 w-5 cursor-pointer object-contain sm:h-6 sm:w-6"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-8">
                  <span className="text-sm font-medium text-purple-color sm:text-base">
                    {t("امتیاز دهید", "Rate this course")}
                  </span>

                  <p className="text-xs text-dark-gray sm:text-sm">
                    {formatRating(courseData.courseRate)}{" "}
                    {t("امتیاز", "Rating")}
                  </p>
                </div>
              </div>
            </section>
          </aside>

          {/* Description */}
          <section className="min-w-0 rounded-3xl bg-default-light px-4 py-6 shadow-[0_0_15px_rgba(0,0,0,0.06)] sm:px-7 sm:py-8 lg:col-span-2 lg:px-8 lg:py-10">
            <h2 className="mb-5 text-xl font-bold text-purple-color sm:mb-6 sm:text-2xl lg:text-3xl">
              {t("توضیحات", "Description")}
            </h2>

            <p className="text-justify text-sm leading-8 text-dark-gray sm:text-base sm:leading-9">
              <T key={`${currentLanguage}-${courseDescription}`}>
                {courseDescription}
              </T>
            </p>
          </section>
        </div>
      </div>

      {/* Comments */}
      <CourseComment courseId={id} />

      {/* Course Slider */}
      <CourseDetailSlider />

      {/* Rating Modal */}
      {isRatingModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setIsRatingModalOpen(false)}
        >
          <div
            dir={isRtl ? "rtl" : "ltr"}
            className="w-full max-w-md rounded-3xl border border-purple-primary-bg bg-default-light p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-center text-lg font-bold text-purple-color">
              {t("امتیاز شما به این دوره", "Your Rating for This Course")}
            </h2>

            <p className="mt-3 text-center text-sm text-dark-gray">
              {t(
                "میزان رضایت خودت از این دوره رو مشخص کن.",
                "Choose how satisfied you are with this course.",
              )}
            </p>

            <div
              dir="ltr"
              className="mt-7 flex items-center justify-center gap-3"
            >
              {[1, 2, 3, 4, 5].map((number) => (
                <img
                  key={number}
                  src={number <= selectedRating ? Star : GrayStar}
                  alt={`${number} stars`}
                  onClick={() =>
                    setSelectedRating((prev) => (prev === number ? 0 : number))
                  }
                  className="h-9 w-9 cursor-pointer object-contain transition hover:scale-110 sm:h-11 sm:w-11"
                />
              ))}
            </div>

            <p className="mt-4 text-center text-sm font-medium text-purple-color">
              {selectedRating === 0
                ? t("هنوز امتیازی انتخاب نکرده‌اید", "No rating selected yet")
                : t(
                    `${selectedRating} از ۵ امتیاز`,
                    `${selectedRating} out of 5 stars`,
                  )}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsRatingModalOpen(false)}
                className="w-full rounded-full border border-purple-primary px-4 py-3 text-sm font-bold text-purple-primary transition hover:bg-purple-primary-bg"
              >
                {t("فعلاً نمی‌خوام", "Cancel")}
              </button>

              <button
                type="button"
                onClick={() => handleRating(selectedRating)}
                disabled={selectedRating === 0 || isSubmitting}
                className="w-full rounded-full bg-purple-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-purple-secondary disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? t("در حال ثبت...", "Submitting...")
                  : t("ثبت امتیاز", "Submit Rating")}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CourseDetail;
