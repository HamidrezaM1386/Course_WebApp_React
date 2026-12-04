
import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

import { T, useLanguageSwitcher } from "@magic-translate/react";

import Home from "../../assets/icon/course detail/Home.png";
import DasteBandi from "../../assets/icon/course detail/DasteBandi.png";
import DateIcon from "../../assets/icon/course detail/Date.png";
import Ostad from "../../assets/icon/course detail/Ostad.png";
import Hat from "../../assets/icon/course detail/Hat.png";
import Star from "../../assets/icon/course detail/Star.png";
import HalfStar from "../../assets/icon/course detail/HalfStar.png";
import Like from "../../assets/icon/course detail/Like.png";
import DissLike from "../../assets/icon/course detail/DissLike.png";
import GrayStar from "../../assets/icon/course detail/GrayStar.png";
import eye from "../../assets/icon/course detail/eye.png";

import api from "../../service/api";

import {
  addFavoriteNews,
  MY_FAVORITE_NEWS_QUERY_KEY,
} from "../../service/myFavoriteNews";

import favorite from "../../assets/icon/course detail/favourite.png";
import BlogDetailSlider from "../BlogDetail/BlogDetailSlider";
import toast from "react-hot-toast";
import BlogComment from "../BlogComment/BlogComment";

// تبدیل امتیاز به عدد با یک رقم اعشار
const formatRating = (rating) => {
  const value = Number(rating);
  return Number.isFinite(value) ? value.toFixed(1) : "0.0";
};

// تعیین تصویر ستاره بر اساس امتیاز
const getStarSrc = (number, rating) => {
  const value = Number(rating);

  if (!Number.isFinite(value)) return GrayStar;

  if (value >= number) return Star;

  if (value > number - 1) return HalfStar;

  return GrayStar;
};

// تبدیل تاریخ بر اساس زبان
const formatDate = (date, isRtl) => {
  if (!date) return isRtl ? "نامشخص" : "Unknown";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return isRtl ? "نامشخص" : "Unknown";
  }

  return parsedDate.toLocaleDateString(isRtl ? "fa-IR" : "en-US");
};

// ==============================
// Favorite Blog Button
// ==============================

const FavoriteBlogButton = ({ newsId }) => {
  const queryClient = useQueryClient();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: addFavoriteNews,
    retry: false,

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: MY_FAVORITE_NEWS_QUERY_KEY,
      });
    },
  });

  const serverMessage = error?.response?.data?.message;

  const errorMessage =
    error?.response?.status === 401
      ? isRtl
        ? "سرور دسترسی را تأیید نکرد. لطفاً دوباره وارد حساب شوید."
        : "Access denied. Please log in again."
      : error?.code === "ECONNABORTED" || error?.code === "ETIMEDOUT"
        ? isRtl
          ? "پاسخی از سرور نرسید. قبل از تلاش دوباره، فهرست علاقه‌مندی‌ها را بررسی کنید."
          : "No response from server. Check your favorites before trying again."
        : typeof serverMessage === "string" && serverMessage.trim()
          ? serverMessage
          : !error?.response && !error?.code && error?.message
            ? error.message
            : isRtl
              ? "افزودن بلاگ به علاقه‌مندی‌ها انجام نشد. دوباره تلاش کنید."
              : "Failed to add blog to favorites. Please try again.";

  return (
    <div className="mt-6 sm:mt-7">
      <button
        type="button"
        onClick={() => mutate(newsId)}
        disabled={isPending || isSuccess}
        aria-busy={isPending}
        className="flex h-[40px] w-full items-center justify-center rounded-full bg-purple-primary text-sm font-bold text-white shadow-[0_4px_12px_rgba(98,70,229,0.15)] transition-colors duration-200 hover:bg-purple-secondary disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending
          ? isRtl
            ? "در حال افزودن…"
            : "Adding…"
          : isSuccess
            ? isRtl
              ? "به علاقه‌مندی‌ها اضافه شد"
              : "Added to Favorites"
            : isRtl
              ? "اضافه به علاقه‌مندی‌ها"
              : "Add to Favorites"}
      </button>

      {isError && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <span role="status" className="sr-only">
        {isSuccess
          ? isRtl
            ? "بلاگ به علاقه‌مندی‌ها اضافه شد."
            : "Blog added to favorites."
          : ""}
      </span>
    </div>
  );
};

// ==============================
// API Functions
// ==============================

const setNewsRating = (newsId, rateNumber) => {
  return api.post("/News/NewsRate", undefined, {
    params: {
      NewsId: newsId,
      RateNumber: rateNumber,
    },
    transformRequest: [(data) => data],
  });
};

const addNewsLike = (newsId) => {
  return api.post(`/News/NewsLike/${newsId}`, undefined, {
    transformRequest: [(data) => data],
  });
};

const addNewsDislike = (newsId) => {
  return api.post(`/News/NewsDissLike/${newsId}`, undefined, {
    transformRequest: [(data) => data],
  });
};

// ==============================
// Blog Detail
// ==============================

const BlogDetail = () => {
  const { id } = useParams();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const [reaction, setReaction] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [isReactionSubmitting, setIsReactionSubmitting] = useState(false);

  const queryClient = useQueryClient();

  // دریافت اطلاعات بلاگ
  const {
    data: blogResponse,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["blogDetails", id],

    queryFn: async () => {
      const response = await api.get(`/News/${id}`);
      return response.data;
    },

    enabled: Boolean(id),
  });

  const blogData = blogResponse?.detailsNewsDto;

  // تنظیم وضعیت لایک و دیسلایک
  useEffect(() => {
    if (!blogData) return;

    if (blogData.currentUserIsLike) {
      setReaction("like");
    } else if (blogData.currentUserIsDissLike) {
      setReaction("dislike");
    } else {
      setReaction(null);
    }
  }, [blogData]);

  // امتیازدهی به بلاگ
  const handleRating = async (rating) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error(
        isRtl
          ? "برای ثبت امتیاز ابتدا وارد حساب کاربری شوید"
          : "Please log in to rate this blog",
      );

      setIsRatingModalOpen(false);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await setNewsRating(id, rating);

      if (response.data.success) {
        setIsRatingModalOpen(false);
        setSelectedRating(0);

        toast.success(
          response.data.message ||
            (isRtl
              ? "امتیاز شما با موفقیت ثبت شد"
              : "Your rating was submitted successfully"),
        );

        await queryClient.invalidateQueries({
          queryKey: ["blogDetails", id],
        });
      } else {
        toast.error(
          response.data.message ||
            (isRtl ? "ثبت امتیاز ناموفق بود" : "Failed to submit rating"),
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          (isRtl ? "ثبت امتیاز ناموفق بود" : "Failed to submit rating"),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // دریافت کامنت‌های بلاگ
  const { data: newsCommentsResponse } = useQuery({
    queryKey: ["NewsComments", id],

    queryFn: async () => {
      const response = await api.get(`/News/GetNewsComments?NewsId=${id}`);

      return response.data;
    },

    enabled: Boolean(id),
  });

  const comments = Array.isArray(blogResponse?.commentDtos)
    ? blogResponse.commentDtos
    : [];

  if (!id) {
    return (
      <p className="p-5 text-center">
        {isRtl ? "شناسه بلاگ معتبر نیست." : "Invalid blog ID."}
      </p>
    );
  }

  // Loading
  if (isLoading) {
    return (
      <div
  dir="rtl"
        className="flex min-h-screen items-center justify-center"
      >
        <p className="text-lg font-bold">
          {isRtl
            ? "در حال دریافت اطلاعات بلاگ..."
            : "Loading blog details..."}
        </p>
      </div>
    );
  }

  // Error
  if (isError) {
    return (
      <p className="p-5 text-center">
        {error?.response?.data?.message ||
          (isRtl
            ? "دریافت اطلاعات بلاگ ناموفق بود"
            : "Failed to load blog details")}
      </p>
    );
  }

  if (!blogData) {
    return (
      <p className="p-5 text-center">
        {isRtl ? "اطلاعات بلاگ پیدا نشد." : "Blog information not found."}
      </p>
    );
  }

  // لایک و دیسلایک
  const handleReaction = async (type) => {
    if (isReactionSubmitting) {
      return;
    }

    try {
      setIsReactionSubmitting(true);

      if (type === "like") {
        await addNewsLike(id);
      } else {
        await addNewsDislike(id);
      }

      setReaction(type);

      setLikes(0);
      setDislikes(0);

      await queryClient.invalidateQueries({
        queryKey: ["blogDetails", id],
      });

      toast.success(
        isRtl ? "نظر شما ثبت شد" : "Your reaction was submitted",
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          (isRtl ? "ثبت واکنش ناموفق بود" : "Failed to submit reaction"),
      );
    } finally {
      setIsReactionSubmitting(false);
    }
  };

  // تگ‌های بلاگ
  const tags =
    typeof blogData.keyword === "string"
      ? blogData.keyword
          .split(/[،,]/)
          .map((tag) => tag.trim())
          .filter(Boolean)
      : [];

  // مشخصات بلاگ
  const details = [
    {
      icon: DasteBandi,
      label: isRtl ? "دسته بندی" : "Category",
      value: blogData.newsCatregoryName || (isRtl ? "نامشخص" : "Unknown"),
      pill: true,
    },
    {
      icon: DateIcon,
      label: isRtl ? "تاریخ انتشار" : "Publish Date",
      value: formatDate(blogData.insertDate, isRtl),
    },
    {
      icon: eye,
      label: isRtl ? "بازدیدکنندگان" : "Views",
      value: Number(blogData.currentView || 0).toLocaleString(
        isRtl ? "fa-IR" : "en-US",
      ),
    },
    {
      icon: favorite,
      label: isRtl ? "تعداد نظرات" : "Comments",
      value: Number(blogData.commentsCount ?? comments.length).toLocaleString(
        isRtl ? "fa-IR" : "en-US",
      ),
    },
  ];

  const imageAddress = blogData.currentImageAddress;

  return (
    <main
dir="rtl"
      className="mt-20 min-h-screen w-full min-w-0 max-w-full overflow-x-clip bg-background-default-bg px-4 py-6 text-default-black sm:px-6 lg:px-10 lg:py-10"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1440px]">
        {/* مسیر صفحه */}
        <nav
          aria-label={isRtl ? "مسیر صفحه" : "Breadcrumb"}
          className="mb-6 flex w-full min-w-0 flex-wrap items-center justify-center gap-2 text-xs text-dark-gray sm:mb-8"
        >
          <img
            src={Home}
            alt=""
            className="relative -top-1 h-5 w-5 shrink-0"
          />

          <Link to="/" className="text-base">
            {isRtl ? "خانه" : "Home"}
          </Link>

          <span className="text-base">&gt;</span>

          <Link to="/blogs" className="text-base">
            {isRtl ? "بلاگ‌ها" : "Blogs"}
          </Link>

          <span className="text-base">&gt;</span>

          <span className="text-base font-semibold text-purple-primary">
            {isRtl ? "جزئیات بلاگ" : "Blog Details"}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.58fr)] xl:gap-10">
          {/* بخش اصلی بلاگ */}
          <section className="min-w-0">
            <header className="mb-5 sm:mb-7">
              <h1
                className={`text-xl font-bold leading-relaxed sm:text-2xl lg:text-[clamp(22px,2vw,32px)] ${
                  isRtl ? "text-right" : "text-left"
                }`}
              >
                <span className="text-purple-color">
                  <T key={`${currentLanguage}-${blogData.title}`}>
                    {blogData.title}
                  </T>
                </span>
              </h1>

              {blogData.miniDescribe && (
                <p className="mt-2 text-justify text-xs leading-6 text-dark-gray sm:text-sm sm:leading-7">
                  <T key={`${currentLanguage}-${blogData.miniDescribe}`}>
                    {blogData.miniDescribe}
                  </T>
                </p>
              )}
            </header>

            {/* تصویر بلاگ */}
            <div className="flex aspect-[1.35/1] w-full items-center justify-center overflow-hidden rounded-2xl bg-purple-primary-bg text-violet-700 sm:aspect-[1.55/1] lg:aspect-[1.65/1]">
              {imageAddress ? (
                <img
                  src={imageAddress}
                  alt={blogData.title || "Blog image"}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";

                    const fallback =
                      event.currentTarget.parentElement?.querySelector(
                        "[data-image-fallback]",
                      );

                    if (fallback) {
                      fallback.classList.remove("hidden");
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              ) : null}

              <span
                data-image-fallback
                className={`${
                  imageAddress ? "hidden" : "flex"
                } h-full w-full items-center justify-center text-2xl font-bold`}
              >
                {isRtl ? "تصویر موجود نیست" : "Image not available"}
              </span>
            </div>

            {/* تگ‌ها و لایک */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="rounded-full border border-purple-secondary px-3 py-1 text-xs text-purple-color sm:px-4"
                  >
                    <T key={`${currentLanguage}-${tag}`}>{tag}</T>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs text-dark-gray">
                {/* لایک */}
                <button
                  type="button"
                  disabled={isReactionSubmitting}
                  onClick={() => handleReaction("like")}
                  aria-label={isRtl ? "پسندیدن بلاگ" : "Like blog"}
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
                    {Number(blogData.currentLikeCount ?? 0) + likes}
                  </span>
                </button>

                {/* دیسلایک */}
                <button
                  type="button"
                  disabled={isReactionSubmitting}
                  onClick={() => handleReaction("dislike")}
                  aria-label={isRtl ? "نپسندیدن بلاگ" : "Dislike blog"}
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
                    {Number(blogData.currentDissLikeCount ?? 0) + dislikes}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* مشخصات بلاگ */}
          <aside className="flex min-w-0 flex-col gap-5 sm:gap-6">
            <section className="w-full min-w-0 rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_8px_25px_rgba(98,70,223,0.12)] sm:px-7 sm:py-6 lg:px-8 lg:py-10">
              <h2 className="mb-5 text-base font-bold text-purple-color sm:mb-6 sm:text-lg">
                {isRtl ? "مشخصات بلاگ" : "Blog Information"}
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

              <FavoriteBlogButton key={id} newsId={id} />

              {/* نویسنده بلاگ */}
              <div className="mt-4 flex items-center gap-3 rounded-full border border-light-gray bg-default-light p-2 shadow-[0_8px_25px_rgba(98,70,223,0.12)] sm:mt-5 sm:gap-4">
                <img
                  src={blogData.addUserProfileImage || Ostad}
                  alt={isRtl ? "نویسنده بلاگ" : "Blog author"}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = Ostad;
                  }}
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
                      <T
                        key={`${currentLanguage}-${blogData.addUserFullName}`}
                      >
                        {blogData.addUserFullName ||
                          (isRtl ? "نویسنده بلاگ" : "Blog Author")}
                      </T>
                    </p>
                  </div>

                  <p className="mt-1 line-clamp-2 text-[9px] leading-4 text-dark-gray sm:text-[10px]">
                    {isRtl ? "نویسنده مقاله" : "Article Author"}
                  </p>
                </div>
              </div>
            </section>

            {/* امتیاز کاربران */}
            <section className="w-full min-w-0 rounded-3xl border border-purple-primary-bg bg-default-light p-4 shadow-[0_0_20px_rgba(98,70,223,0.12)] sm:p-5">
              <div className="grid grid-cols-2 items-start gap-2">
                <div className="flex min-w-0 flex-col items-start gap-8">
                  <h2 className="text-sm font-bold leading-7 text-purple-color sm:text-base">
                    {isRtl ? "امتیاز کاربران از بلاگ" : "User Blog Rating"}
                  </h2>

                  <div dir="ltr" className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((number) => (
                      <img
                        key={number}
                        src={getStarSrc(number, blogData.newsRate?.avg)}
                        alt=""
                        onClick={() => {
                          const token = localStorage.getItem("token");

                          if (!token) {
                            toast.error(
                              isRtl
                                ? "برای ثبت امتیاز ابتدا وارد حساب کاربری شوید"
                                : "Please log in to rate this blog",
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

                <div className="flex min-w-0 flex-col items-end gap-8">
                  <span className="text-sm font-medium text-purple-color sm:text-base">
                    {isRtl ? "امتیاز کاربران" : "User Rating"}
                  </span>

                  <p className="text-xs text-dark-gray sm:text-sm">
                    {formatRating(blogData.newsRate?.avg)}{" "}
                    {isRtl ? "امتیاز" : "Rating"}

                    <span className={isRtl ? "mr-1" : "ml-1"}>
                      (
                      {Number(
                        blogData.newsRate?.count || 0,
                      ).toLocaleString(isRtl ? "fa-IR" : "en-US")}{" "}
                      {isRtl ? "نفر" : "Users"})
                    </span>
                  </p>
                </div>
              </div>
            </section>
          </aside>

          {/* متن اصلی مقاله */}
          <section className="min-w-0 rounded-3xl bg-default-light px-4 py-6 shadow-[0_0_24px_rgba(98,70,223,0.06)] sm:px-7 sm:py-8 lg:col-span-2 lg:px-8 lg:py-10">
            <h2 className="mb-5 text-xl font-bold text-purple-color sm:mb-6 sm:text-2xl lg:text-3xl">
              {isRtl ? "توضیحات" : "Description"}
            </h2>

            <p className="whitespace-pre-line text-justify text-sm leading-8 text-dark-gray sm:text-base sm:leading-9">
              {blogData.describe ? (
                <T key={`${currentLanguage}-${blogData.describe}`}>
                  {blogData.describe}
                </T>
              ) : (
                isRtl
                  ? "توضیحاتی برای این بلاگ ثبت نشده است."
                  : "No description is available for this blog."
              )}
            </p>
          </section>
        </div>
      </div>

      {/* کامنت‌های بلاگ */}
      <BlogComment newsId={id} />

      {/* اسلایدر پایین صفحه */}
      <BlogDetailSlider />

      {/* مودال امتیازدهی */}
      {isRatingModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setIsRatingModalOpen(false)}
        >
          <div
      dir="rtl"
            className="w-full max-w-md rounded-3xl border border-purple-primary-bg bg-default-light p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-center text-lg font-bold text-purple-color">
              {isRtl ? "امتیاز شما به این بلاگ" : "Rate This Blog"}
            </h2>

            <p className="mt-3 text-center text-sm text-dark-gray">
              {isRtl
                ? "میزان رضایت خودت از این بلاگ رو مشخص کن."
                : "Let us know how much you liked this blog."}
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
                    setSelectedRating((prev) =>
                      prev === number ? 0 : number,
                    )
                  }
                  className="h-9 w-9 cursor-pointer object-contain transition hover:scale-110 sm:h-11 sm:w-11"
                />
              ))}
            </div>

            <p className="mt-4 text-center text-sm font-medium text-purple-color">
              {selectedRating === 0
                ? isRtl
                  ? "هنوز امتیازی انتخاب نکرده‌اید"
                  : "You haven't selected a rating yet"
                : isRtl
                  ? `${selectedRating} از ۵ امتیاز`
                  : `${selectedRating} out of 5`}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setIsRatingModalOpen(false);
                  setSelectedRating(0);
                }}
                className="w-full rounded-full border border-purple-primary px-4 py-3 text-sm font-bold text-purple-primary transition hover:bg-purple-primary-bg"
              >
                {isRtl ? "فعلاً نمی‌خوام" : "Cancel"}
              </button>

              <button
                type="button"
                onClick={() => handleRating(selectedRating)}
                disabled={selectedRating === 0 || isSubmitting}
                className="w-full rounded-full bg-purple-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-purple-secondary disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? isRtl
                    ? "در حال ثبت..."
                    : "Submitting..."
                  : isRtl
                    ? "ثبت امتیاز"
                    : "Submit Rating"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default BlogDetail;
