import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";

import api from "../../service/api";
import Like from "../../assets/icon/course detail/Like.png";
import DissLike from "../../assets/icon/course detail/DissLike.png";

import { T, useLanguageSwitcher } from "@magic-translate/react";
import BlogCommentSkeleton from "../../components/common/BlogCommentSkeleton";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const getCurrentUser = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.accounts?.[0]?.id ?? null;
  } catch {
    return null;
  }
};

const userIpAddress = "";

const BlogReplies = ({ newsId, commentId, onSpeak, speakingId }) => {
  const queryClient = useQueryClient();
  const currentUserId = getCurrentUser();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const validationSchema = yup.object({
    Title: yup
      .string()
      .trim()
      .required(
        isRtl ? "لطفاً عنوان پاسخ را وارد کنید" : "Please enter a reply title",
      ),

    Describe: yup
      .string()
      .trim()
      .required(
        isRtl ? "لطفاً متن پاسخ را وارد کنید" : "Please enter your reply",
      ),
  });

  const {
    data: replies = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["BlogReplies", newsId, commentId],

    queryFn: async () => {
      if (!commentId) {
        throw new Error(
          isRtl
            ? "شناسه کامنت اصلی وجود ندارد"
            : "Parent comment ID is missing",
        );
      }

      const response = await api.get(
        `/News/GetRepliesComments?Id=${commentId}`,
      );

      const result = response.data;

      if (Array.isArray(result)) return result;
      if (Array.isArray(result?.data)) return result.data;
      if (Array.isArray(result?.items)) return result.items;
      if (Array.isArray(result?.data?.items)) return result.data.items;

      return [];
    },

    enabled: Boolean(newsId && commentId),
  });

  const { mutate: addReply, isPending: isReplyPending } = useMutation({
    mutationFn: async (values) => {
      if (!newsId || !commentId) {
        throw new Error(
          isRtl
            ? "شناسه خبر یا کامنت معتبر نیست"
            : "Invalid news or comment ID",
        );
      }

      if (!currentUserId) {
        throw new Error(
          isRtl
            ? "شناسه کاربر پیدا نشد؛ دوباره وارد حساب شو"
            : "User ID not found. Please log in again.",
        );
      }

      const payload = {
        newsId,
        parentId: commentId,
        userIpAddress,
        title: values.Title.trim(),
        describe: values.Describe.trim(),
        userId: currentUserId,
      };

      const response = await api.post("/News/CreateNewsReplyComment", payload);

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message ||
            (isRtl
              ? "ثبت پاسخ توسط سرور ناموفق بود"
              : "The server failed to submit your reply"),
        );
      }

      return response.data;
    },

    onSuccess: () => {
      toast.success(
        isRtl ? "پاسخ شما ثبت شد" : "Your reply has been submitted",
      );

      queryClient.invalidateQueries({
        queryKey: ["BlogReplies", newsId, commentId],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          (isRtl ? "خطا در ثبت پاسخ" : "Failed to submit reply"),
      );
    },
  });

  return (
    <div
      dir="rtl"
      className={`mt-4 space-y-3 border-purple-primary ${
        isRtl ? "border-r-2 pr-4" : "border-l-2 pl-4"
      }`}
    >
      {isLoading && <BlogCommentSkeleton count={2} compact />}
      {isError && (
        <p className="text-sm text-red-500">
          {isRtl ? "دریافت پاسخ‌ها ناموفق بود:" : "Failed to load replies:"}{" "}
          {error?.message}
        </p>
      )}

      {!isLoading && !isError && replies.length === 0 && (
        <p className="text-sm text-gray-500">
          {isRtl ? "پاسخی یافت نشد." : "No replies found."}
        </p>
      )}

      {replies.map((reply) => (
        <div
          key={reply.id}
          className="rounded-xl border border-gray-400/40 bg-default-gray p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                <T
                  key={`${currentLanguage}-${reply.userFullName || reply.author}`}
                >
                  {reply.userFullName ||
                    reply.author ||
                    (isRtl ? "کاربر" : "User")}
                </T>
              </p>

              <p className="mt-2 text-sm">
                <T key={`${currentLanguage}-${reply.title}`}>{reply.title}</T>
              </p>

              <p className="mt-1 text-sm leading-7">
                <T key={`${currentLanguage}-${reply.describe}`}>
                  {reply.describe}
                </T>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSpeak(reply, `reply-${reply.id}`)}
              className="shrink-0 rounded-lg p-2 text-purple-primary transition hover:bg-purple-primary/10"
              title={
                speakingId === `reply-${reply.id}`
                  ? isRtl
                    ? "توقف پخش"
                    : "Stop reading"
                  : isRtl
                    ? "خواندن پاسخ"
                    : "Read reply"
              }
            >
              {speakingId === `reply-${reply.id}` ? (
                <VolumeX size={20} />
              ) : (
                <Volume2 size={20} />
              )}
            </button>
          </div>
        </div>
      ))}

      <Formik
        initialValues={{
          Title: "",
          Describe: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          if (!currentUserId) {
            toast.error(
              isRtl ? "ابتدا وارد حساب کاربری شوید" : "Please log in first",
            );
            return;
          }

          addReply(values, {
            onSuccess: () => {
              resetForm();
            },
          });
        }}
      >
        {({ errors, touched }) => (
          <Form className="mt-4 space-y-3">
            <Field
              name="Title"
              placeholder={isRtl ? "عنوان پاسخ..." : "Reply title..."}
              className="w-full rounded-xl border border-light-gray bg-default-light p-3 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Title && touched.Title && (
              <p className="text-xs text-red-500">{errors.Title}</p>
            )}

            <Field
              as="textarea"
              name="Describe"
              rows={3}
              placeholder={isRtl ? "پاسخت رو بنویس..." : "Write your reply..."}
              className="w-full resize-none rounded-xl border border-light-gray bg-default-light p-3 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Describe && touched.Describe && (
              <p className="text-xs text-red-500">{errors.Describe}</p>
            )}

            <button
              type="submit"
              disabled={isReplyPending}
              className="rounded-xl bg-purple-primary px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
            >
              {isReplyPending
                ? isRtl
                  ? "در حال ارسال..."
                  : "Sending..."
                : isRtl
                  ? "ارسال پاسخ"
                  : "Submit Reply"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

const BlogComment = ({ newsId }) => {
  const queryClient = useQueryClient();
  const currentUserId = getCurrentUser();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";
  const [speakingId, setSpeakingId] = useState(null);
  const speechRequestId = useRef(0);

  const handleSpeak = (item, itemId) => {
    if (!("speechSynthesis" in window)) {
      toast.error(
        isRtl
          ? "مرورگر شما از پخش متن به صدا پشتیبانی نمی‌کند"
          : "Your browser does not support text-to-speech",
      );
      return;
    }

    // اگر همان مورد در حال پخش است، متوقفش کن
    if (speakingId === itemId) {
      speechRequestId.current += 1;
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    // قطع صدای قبلی
    speechRequestId.current += 1;
    const requestId = speechRequestId.current;

    window.speechSynthesis.cancel();

    const text = `${item.title || ""}. ${item.describe || ""}`;

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = /[\u0600-\u06FF]/.test(text) ? "fa-IR" : "en-US";

    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onend = () => {
      if (speechRequestId.current === requestId) {
        setSpeakingId(null);
      }
    };

    utterance.onerror = () => {
      if (speechRequestId.current === requestId) {
        setSpeakingId(null);
      }
    };

    setSpeakingId(itemId);
    window.speechSynthesis.speak(utterance);
  };
  useEffect(() => {
    return () => {
      speechRequestId.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, []);
  const validationSchema = yup.object({
    Title: yup
      .string()
      .trim()
      .required(
        isRtl ? "لطفاً عنوان نظر را وارد کنید" : "Please enter a comment title",
      ),

    Describe: yup
      .string()
      .trim()
      .required(
        isRtl ? "لطفاً متن نظر را وارد کنید" : "Please enter your comment",
      ),
  });

  // دریافت کامنت‌های بلاگ
  const {
    data: comments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["BlogComments", newsId],

    queryFn: async () => {
      const response = await api.get(`/News/GetNewsComments?NewsId=${newsId}`);

      const result = response.data;

      return Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];
    },

    enabled: Boolean(newsId),
  });

  // ثبت کامنت جدید
  const { mutate, isPending } = useMutation({
    mutationFn: async (values) => {
      const response = await api.post("/News/CreateNewsComment", {
        newsId,
        userIpAddress,
        title: values.Title.trim(),
        describe: values.Describe.trim(),
        userId: currentUserId,
      });

      return response.data;
    },

    onSuccess: (data) => {
      if (data?.success === false) {
        toast.error(
          data.message ||
            (isRtl ? "ثبت کامنت ناموفق بود" : "Failed to submit comment"),
        );
        return;
      }

      toast.success(
        isRtl
          ? "کامنت شما بعد از تایید توسط ادمین نمایش داده خواهد شد"
          : "Your comment will be displayed after admin approval",
      );

      queryClient.invalidateQueries({
        queryKey: ["BlogComments", newsId],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          (isRtl ? "خطا در ارسال کامنت" : "Failed to send comment"),
      );
    },
  });

  // لایک و دیسلایک
  const { mutate: changeCommentEmotion, isPending: isEmotionPending } =
    useMutation({
      mutationFn: async ({ commentId, action, isRemoving, deleteEntityId }) => {
        if (isRemoving) {
          if (!deleteEntityId) {
            throw new Error(
              isRtl
                ? "شناسه واکنش برای حذف در اطلاعات کامنت موجود نیست"
                : "Reaction ID required for deletion was not found",
            );
          }

          const response = await api.delete("/News/DeleteCommentLikeNews", {
            data: {
              deleteEntityId,
            },
          });

          return response.data;
        }

        const response = await api.post(
          `/News/CommentLike/${commentId}?LikeType=${action === "like"}`,
        );

        return response.data;
      },

      onSuccess: (_, variables) => {
        toast.success(
          variables.isRemoving
            ? isRtl
              ? "نظر شما حذف شد"
              : "Your reaction has been removed"
            : isRtl
              ? "نظر شما با موفقیت ثبت شد"
              : "Your reaction has been submitted",
        );

        queryClient.invalidateQueries({
          queryKey: ["BlogComments", newsId],
        });
      },

      onError: (error) => {
        toast.error(
          error.response?.data?.message ||
            error.message ||
            (isRtl ? "خطا در ثبت واکنش" : "Failed to submit reaction"),
        );
      },
    });

  return (
    <section className="mt-12 w-full" dir="rtl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-default-black">
          {isRtl ? "نظرات کاربران" : "User Comments"}
        </h2>

        <p className="mt-2 text-sm text-default-black">
          {isRtl
            ? "نظرات کاربران درباره این بلاگ"
            : "User comments about this blog"}
        </p>
      </div>

      <Formik
        initialValues={{ Title: "", Describe: "" }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          if (!newsId) {
            toast.error(isRtl ? "شناسه بلاگ معتبر نیست" : "Invalid blog ID");
            return;
          }

          if (!currentUserId) {
            toast.error(
              isRtl ? "ابتدا وارد حساب کاربری شوید" : "Please log in first",
            );
            return;
          }

          mutate(values, {
            onSuccess: (data) => {
              if (data?.success !== false) {
                resetForm();
              }
            },
          });
        }}
      >
        {({ errors, touched }) => (
          <Form className="rounded-2xl border border-light-gray bg-default-light p-5 shadow-sm">
            <h3 className="mb-5 text-base font-bold text-default-black">
              {isRtl ? "ثبت نظر جدید" : "Add a New Comment"}
            </h3>

            <Field
              name="Title"
              type="text"
              placeholder={isRtl ? "عنوان نظر..." : "Comment title..."}
              className="mb-2 w-full rounded-xl border border-light-gray bg-default-gray p-4 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Title && touched.Title && (
              <p className="mb-3 text-xs text-red-500">{errors.Title}</p>
            )}

            <Field
              as="textarea"
              name="Describe"
              placeholder={
                isRtl
                  ? "نظر خودت رو درباره این بلاگ بنویس..."
                  : "Write your comment about this blog..."
              }
              rows={4}
              className="w-full resize-none rounded-xl border border-light-gray bg-default-gray p-4 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Describe && touched.Describe && (
              <p className="mt-2 text-xs text-red-500">{errors.Describe}</p>
            )}

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs text-default-black">
                {isRtl
                  ? "نظرت رو با بقیه به اشتراک بذار"
                  : "Share your thoughts with others"}
              </span>

              <button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-purple-primary px-7 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending
                  ? isRtl
                    ? "در حال ارسال..."
                    : "Sending..."
                  : isRtl
                    ? "ارسال نظر"
                    : "Submit Comment"}
              </button>
            </div>
          </Form>
        )}
      </Formik>

      <div className="mt-8 space-y-4">
        <h3 className="text-lg font-bold text-default-black">
          {isRtl ? "نظرات کاربران" : "User Comments"} (
          {comments.length.toLocaleString(isRtl ? "fa-IR" : "en-US")})
        </h3>

        {isLoading && <BlogCommentSkeleton count={3} />}

        {isError && (
          <p className="py-5 text-center text-sm text-red-500">
            {isRtl
              ? "دریافت نظرات با خطا مواجه شد."
              : "An error occurred while loading comments."}
          </p>
        )}

        {!isLoading && !isError && comments.length === 0 && (
          <p className="rounded-xl bg-default-light p-5 text-center text-sm text-gray-500">
            {isRtl
              ? "هنوز نظری برای این بلاگ ثبت نشده است."
              : "No comments have been submitted for this blog yet."}
          </p>
        )}

        {!isLoading &&
          !isError &&
          comments.map((comment) => {
            const isMyComment =
              Number(comment.userId) === Number(currentUserId);

            return (
              <article
                key={comment.id}
                className="rounded-2xl border border-light-gray bg-default-light p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-gray-500 whitespace-nowrap">
                      {comment.insertDate
                        ? new Date(comment.insertDate).toLocaleDateString(
                            isRtl ? "fa-IR" : "en-US",
                          )
                        : ""}
                    </p>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base font-bold text-default-black">
                        <T key={`${currentLanguage}-${comment.title}`}>
                          {comment.title}
                        </T>
                      </h4>

                      <p className="mt-2 text-sm leading-8 text-default-black">
                        <T key={`${currentLanguage}-${comment.describe}`}>
                          {comment.describe}
                        </T>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(comment, `comment-${comment.id}`)
                      }
                      className="shrink-0 rounded-lg p-2 text-purple-primary transition hover:bg-purple-primary/10"
                      title={
                        speakingId === `comment-${comment.id}`
                          ? isRtl
                            ? "توقف پخش"
                            : "Stop reading"
                          : isRtl
                            ? "خواندن کامنت"
                            : "Read comment"
                      }
                    >
                      {speakingId === `comment-${comment.id}` ? (
                        <VolumeX size={21} />
                      ) : (
                        <Volume2 size={21} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-5 text-sm">
                  <button
                    type="button"
                    disabled={isEmotionPending}
                    onClick={() =>
                      changeCommentEmotion({
                        commentId: comment.id,
                        action: "like",
                        isRemoving: comment.currentUserIsLike,
                        deleteEntityId: comment.currentUserLikeId,
                      })
                    }
                    className={`flex items-center gap-2 disabled:opacity-50 ${
                      comment.currentUserIsLike
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                    aria-label={isRtl ? "پسندیدن" : "Like"}
                  >
                    <img
                      src={Like}
                      alt=""
                      className={`h-5 w-5 ${
                        comment.currentUserIsLike
                          ? "brightness-0 saturate-100 [filter:invert(48%)_sepia(91%)_saturate(400%)_hue-rotate(85deg)]"
                          : ""
                      }`}
                    />

                    <span>
                      {Number(comment.likeCount ?? 0).toLocaleString(
                        isRtl ? "fa-IR" : "en-US",
                      )}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={isEmotionPending}
                    onClick={() =>
                      changeCommentEmotion({
                        commentId: comment.id,
                        action: "dislike",
                        isRemoving: comment.currentUserIsDissLike,
                        deleteEntityId: comment.currentUserDislikeId,
                      })
                    }
                    className={`flex items-center gap-2 disabled:opacity-50 ${
                      comment.currentUserIsDissLike
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                    aria-label={isRtl ? "نپسندیدن" : "Dislike"}
                  >
                    <img
                      src={DissLike}
                      alt=""
                      className={`h-5 w-5 ${
                        comment.currentUserIsDissLike
                          ? "brightness-0 saturate-100 [filter:invert(20%)_sepia(90%)_saturate(6000%)_hue-rotate(345deg)]"
                          : ""
                      }`}
                    />

                    <span>
                      {Number(comment.dissLikeCount ?? 0).toLocaleString(
                        isRtl ? "fa-IR" : "en-US",
                      )}
                    </span>
                  </button>
                </div>

                <BlogReplies
                  newsId={newsId}
                  commentId={comment.id}
                  onSpeak={handleSpeak}
                  speakingId={speakingId}
                />
              </article>
            );
          })}
      </div>
    </section>
  );
};

export default BlogComment;
