import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import api from "../../service/api";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";

import { T, useLanguageSwitcher } from "@magic-translate/react";

import Like from "../../assets/icon/course detail/Like.png";
import DissLike from "../../assets/icon/course detail/DissLike.png";
import CourseCommentSkeleton from "../../components/common/CourseCommentSkeleton";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect } from "react";

// اعتبارسنجی فرم
const getValidationSchema = (isRtl) =>
  yup.object({
    Title: yup
      .string()
      .trim()
      .required(
        isRtl ? "لطفاً عنوان نظر را وارد کنید" : "Please enter a title",
      ),

    Describe: yup
      .string()
      .trim()
      .required(
        isRtl ? "لطفاً متن نظر را وارد کنید" : "Please enter your comment",
      ),
  });

// استخراج شناسه کاربر از توکن
const getCurrentUserId = () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));

    return payload.accounts?.[0]?.id || null;
  } catch {
    return null;
  }
};

// ==============================
// Course Replies
// ==============================

const CourseReplies = ({ courseId, commentId }) => {
  const queryClient = useQueryClient();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const [speakingReplyId, setSpeakingReplyId] = useState(null);

  const handleSpeakReply = (reply) => {
    if (!("speechSynthesis" in window)) {
      toast.error(
        isRtl
          ? "مرورگر شما از پخش متن به صدا پشتیبانی نمی‌کند"
          : "Your browser does not support text-to-speech",
      );
      return;
    }

    if (speakingReplyId === reply.id) {
      window.speechSynthesis.cancel();
      setSpeakingReplyId(null);
      return;
    }

    window.speechSynthesis.cancel();

    const text = `${reply.title || ""}. ${reply.describe || ""}`;

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = /[\u0600-\u06FF]/.test(text) ? "fa-IR" : "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onend = () => setSpeakingReplyId(null);
    utterance.onerror = () => setSpeakingReplyId(null);

    setSpeakingReplyId(reply.id);

    window.speechSynthesis.speak(utterance);
  };
  const validationSchema = getValidationSchema(isRtl);

  // ثبت پاسخ
  const { mutate: addReply, isPending: isReplyPending } = useMutation({
    mutationFn: async (formData) => {
      const response = await api.post(
        "/Course/AddReplyCourseComment",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 60000,
        },
      );

      return response.data;
    },

    onSuccess: () => {
      toast.success(
        isRtl ? "پاسخ شما ثبت شد" : "Your reply has been submitted",
      );

      queryClient.invalidateQueries({
        queryKey: ["CourseReplies", courseId, commentId],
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

  // دریافت پاسخ‌ها
  const {
    data: replies = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["CourseReplies", courseId, commentId],

    queryFn: async () => {
      const response = await api.get(
        `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`,
      );

      return Array.isArray(response.data) ? response.data : [];
    },

    enabled: Boolean(courseId && commentId),
  });

  if (isLoading) {
    return (
      <div className="mt-4 space-y-3">
        <CourseCommentSkeleton count={2} compact />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="mt-3 text-xs text-red-500">
        {isRtl ? "خطا در دریافت پاسخ‌ها" : "Error loading replies"}
      </p>
    );
  }

  return (
    <div
      className={`mt-4 space-y-3 ${
        isRtl
          ? "border-r-2 border-purple-primary pr-4"
          : "border-l-2 border-purple-primary pl-4"
      }`}
      dir="rtl"
    >
      {replies.map((reply) => (
        <div
          key={reply.id}
          className="rounded-xl border border-gray-400/40 bg-default-gray p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                <T key={`${currentLanguage}-${reply.author}`}>{reply.author}</T>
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
              onClick={() => handleSpeakReply(reply)}
              className="shrink-0 rounded-lg p-2 text-purple-primary transition hover:bg-purple-primary/10"
              title={
                speakingReplyId === reply.id
                  ? isRtl
                    ? "توقف پخش"
                    : "Stop reading"
                  : isRtl
                    ? "خواندن پاسخ"
                    : "Read reply"
              }
            >
              {speakingReplyId === reply.id ? (
                <VolumeX size={20} />
              ) : (
                <Volume2 size={20} />
              )}
            </button>
          </div>
        </div>
      ))}

      {/* فرم ثبت پاسخ */}
      <Formik
        initialValues={{
          Title: "",
          Describe: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          const formData = new FormData();

          formData.append("CommentId", commentId);
          formData.append("CourseId", courseId);
          formData.append("Title", values.Title.trim());
          formData.append("Describe", values.Describe.trim());

          addReply(formData, {
            onSuccess: () => resetForm(),
          });
        }}
      >
        {({ errors, touched }) => (
          <Form className="mt-4 space-y-3">
            <Field
              name="Title"
              placeholder={isRtl ? "عنوان پاسخ..." : "Reply title..."}
              className="w-full rounded-xl border border-light-gray bg-default-light p-3 text-sm outline-none"
            />

            {errors.Title && touched.Title && (
              <p className="text-xs text-red-500">{errors.Title}</p>
            )}

            <Field
              as="textarea"
              name="Describe"
              rows={3}
              placeholder={isRtl ? "پاسخت رو بنویس..." : "Write your reply..."}
              className="w-full resize-none rounded-xl border border-light-gray bg-default-light p-3 text-sm outline-none"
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
                  : "Send Reply"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

// ==============================
// Course Comment
// ==============================

const CourseComment = ({ courseId }) => {
  const queryClient = useQueryClient();

  const { currentLanguage } = useLanguageSwitcher();
  const isRtl = currentLanguage === "fa";

  const validationSchema = getValidationSchema(isRtl);

  const [editingCommentId, setEditingCommentId] = useState(null);

  const [speakingCommentId, setSpeakingCommentId] = useState(null);

  const handleSpeakComment = (comment) => {
    if (!("speechSynthesis" in window)) {
      toast.error(
        isRtl
          ? "مرورگر شما از پخش متن به صدا پشتیبانی نمی‌کند"
          : "Your browser does not support text-to-speech",
      );
      return;
    }

    // اگر همین کامنت در حال پخش است، صدا متوقف شود
    if (speakingCommentId === comment.id) {
      window.speechSynthesis.cancel();
      setSpeakingCommentId(null);
      return;
    }

    // قطع صدای کامنت قبلی
    window.speechSynthesis.cancel();

    const text = `${comment.title || ""}. ${comment.describe || ""}`;

    const utterance = new SpeechSynthesisUtterance(text);

    // تشخیص زبان متن اصلی کامنت
    utterance.lang = /[\u0600-\u06FF]/.test(text) ? "fa-IR" : "en-US";

    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onend = () => {
      setSpeakingCommentId(null);
    };

    utterance.onerror = () => {
      setSpeakingCommentId(null);
    };

    setSpeakingCommentId(comment.id);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const currentUserId = getCurrentUserId();

  // دریافت کامنت‌های دوره
  const {
    data: comments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["CourseComments", courseId],

    queryFn: async () => {
      const response = await api.get(`/Course/GetCourseCommnets/${courseId}`);

      return Array.isArray(response.data) ? response.data : [];
    },

    enabled: Boolean(courseId),
  });

  // ثبت کامنت جدید
  const { mutate, isPending } = useMutation({
    mutationKey: ["CommentAdding", courseId],

    mutationFn: async (formData) => {
      const response = await api.post("/Course/AddCommentCourse", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 60000,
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
        queryKey: ["CourseComments", courseId],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          (isRtl ? "خطا در ارسال کامنت" : "Error submitting comment"),
      );
    },
  });

  // لایک و دیسلایک کامنت
  const { mutate: changeCommentEmotion, isPending: isEmotionPending } =
    useMutation({
      mutationFn: async ({ commentId, action, isRemoving }) => {
        if (isRemoving) {
          const endpoint =
            action === "like"
              ? "/Course/DeleteCourseCommentLike"
              : "/Course/DeleteCourseDissLike";

          const response = await api.delete(
            `${endpoint}?CourseCommandId=${commentId}`,
          );

          return response.data;
        }

        const endpoint =
          action === "like"
            ? "/Course/AddCourseCommentLike"
            : "/Course/AddCourseCommentDissLike";

        const response = await api.post(
          `${endpoint}?CourseCommandId=${commentId}`,
        );

        return response.data;
      },

      onSuccess: (_, variables) => {
        toast.success(
          variables.isRemoving
            ? isRtl
              ? "نظر شما حذف شد"
              : "Your reaction was removed"
            : isRtl
              ? "نظر شما با موفقیت ثبت شد"
              : "Your reaction was submitted successfully",
        );

        queryClient.invalidateQueries({
          queryKey: ["CourseComments", courseId],
        });
      },

      onError: (error) => {
        toast.error(
          error.response?.data?.message ||
            error.message ||
            (isRtl ? "خطا در ثبت واکنش" : "Error submitting reaction"),
        );
      },
    });

  // ویرایش کامنت
  const editCommentMutation = useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();

      formData.append("CommentId", values.CommentId);
      formData.append("CourseId", values.CourseId);
      formData.append("Title", values.Title);
      formData.append("Describe", values.Describe);

      return await api.put("/Course/UpdateCourseComment", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    },

    onSuccess: () => {
      toast.success(
        isRtl ? "کامنت با موفقیت ویرایش شد" : "Comment updated successfully",
      );

      setEditingCommentId(null);

      queryClient.invalidateQueries({
        queryKey: ["CourseComments", courseId],
      });
    },

    onError: () => {
      toast.error(
        isRtl ? "ویرایش کامنت ناموفق بود" : "Failed to update comment",
      );
    },
  });

  return (
    <section className="mt-12 w-full" dir="rtl">
      {/* عنوان بخش */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-default-black">
          {isRtl ? "نظرات کاربران" : "User Comments"}
        </h2>

        <p className="mt-2 text-sm text-default-black">
          {isRtl
            ? "نظرات کاربران درباره این دوره"
            : "User reviews about this course"}
        </p>
      </div>

      {/* فرم ثبت کامنت */}
      <Formik
        initialValues={{
          Title: "",
          Describe: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          if (!courseId) {
            toast.error(isRtl ? "شناسه دوره معتبر نیست" : "Invalid course ID");
            return;
          }

          const formData = new FormData();

          formData.append("CourseId", courseId);
          formData.append("Title", values.Title.trim());
          formData.append("Describe", values.Describe.trim());

          mutate(formData, {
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
              {isRtl ? "ثبت نظر جدید" : "Write a New Comment"}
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
                  ? "نظر خودت رو درباره این دوره بنویس..."
                  : "Write your opinion about this course..."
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
                  : "Share your opinion with others"}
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

      {/* لیست کامنت‌ها */}
      <div className="mt-8 space-y-4">
        <h3 className="text-lg font-bold text-default-black">
          {isRtl ? "نظرات کاربران" : "User Comments"} ({comments.length})
        </h3>

        {isLoading && <CourseCommentSkeleton count={3} />}

        {isError && (
          <p className="py-5 text-center text-sm text-red-500">
            {isRtl
              ? "دریافت نظرات با خطا مواجه شد."
              : "Failed to load comments."}
          </p>
        )}

        {!isLoading && !isError && comments.length === 0 && (
          <p className="rounded-xl bg-default-light p-5 text-center text-sm text-gray-500">
            {isRtl
              ? "هنوز نظری برای این دوره ثبت نشده است."
              : "No comments have been submitted for this course yet."}
          </p>
        )}

        {!isLoading &&
          !isError &&
          comments.map((comment) => {
            const isMyComment =
              currentUserId !== null &&
              Number(comment.userId) === Number(currentUserId);

            return (
              <article
                key={comment.id}
                className="rounded-2xl border border-light-gray bg-default-light p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    {isMyComment && (
                      <button
                        type="button"
                        onClick={() => setEditingCommentId(comment.id)}
                        className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-4 py-1.5 text-sm font-medium text-blue-600 transition-all hover:bg-blue-600 hover:text-white"
                      >
                        {isRtl ? "ویرایش" : "Edit"}
                      </button>
                    )}

                    <p className="text-xs text-gray-500 whitespace-nowrap">
                      {comment.insertDate
                        ? new Date(comment.insertDate).toLocaleDateString(
                            isRtl ? "fa-IR" : "en-US",
                          )
                        : ""}
                    </p>
                  </div>

                  {/* فرم ویرایش */}
                  {editingCommentId === comment.id ? (
                    <Formik
                      key={comment.id}
                      initialValues={{
                        Title: comment.title || "",
                        Describe: comment.describe || "",
                      }}
                      validationSchema={validationSchema}
                      onSubmit={(values) => {
                        editCommentMutation.mutate({
                          CommentId: comment.id,
                          CourseId: courseId,
                          Title: values.Title,
                          Describe: values.Describe,
                        });
                      }}
                    >
                      {({ errors, touched }) => (
                        <Form className="mt-4 space-y-3">
                          <div>
                            <Field
                              name="Title"
                              type="text"
                              placeholder={
                                isRtl ? "عنوان کامنت" : "Comment title"
                              }
                              className="w-full rounded-lg border border-light-gray bg-default-gray p-3"
                            />

                            {errors.Title && touched.Title && (
                              <p className="mt-1 text-xs text-red-500">
                                {errors.Title}
                              </p>
                            )}
                          </div>

                          <div>
                            <Field
                              as="textarea"
                              name="Describe"
                              placeholder={isRtl ? "متن کامنت" : "Comment text"}
                              className="w-full rounded-lg border border-light-gray bg-default-gray p-3"
                              rows={4}
                            />

                            {errors.Describe && touched.Describe && (
                              <p className="mt-1 text-xs text-red-500">
                                {errors.Describe}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-3">
                            <button
                              type="submit"
                              disabled={editCommentMutation.isPending}
                              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
                            >
                              {editCommentMutation.isPending
                                ? isRtl
                                  ? "در حال ذخیره..."
                                  : "Saving..."
                                : isRtl
                                  ? "ذخیره تغییرات"
                                  : "Save Changes"}
                            </button>

                            <button
                              type="button"
                              onClick={() => setEditingCommentId(null)}
                              className="rounded-lg border border-light-gray px-4 py-2"
                            >
                              {isRtl ? "انصراف" : "Cancel"}
                            </button>
                          </div>
                        </Form>
                      )}
                    </Formik>
                  ) : (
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
                        onClick={() => handleSpeakComment(comment)}
                        className="mt-1 shrink-0 rounded-lg p-2 text-purple-primary transition hover:bg-purple-primary/10"
                        title={
                          speakingCommentId === comment.id
                            ? isRtl
                              ? "توقف پخش"
                              : "Stop reading"
                            : isRtl
                              ? "خواندن کامنت"
                              : "Read comment"
                        }
                      >
                        {speakingCommentId === comment.id ? (
                          <VolumeX size={21} />
                        ) : (
                          <Volume2 size={21} />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* لایک و دیسلایک */}
                <div className="mt-4 flex items-center gap-5 text-sm">
                  <button
                    type="button"
                    disabled={isEmotionPending}
                    onClick={() =>
                      changeCommentEmotion({
                        commentId: comment.id,
                        action: "like",
                        isRemoving: comment.currentUserIsLike,
                      })
                    }
                    className={`flex items-center gap-2 disabled:opacity-50 ${
                      comment.currentUserIsLike
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    <img
                      src={Like}
                      alt={isRtl ? "پسندیدن" : "Like"}
                      className={`h-5 w-5 ${
                        comment.currentUserIsLike
                          ? "brightness-0 saturate-100 [filter:invert(48%)_sepia(91%)_saturate(400%)_hue-rotate(85deg)]"
                          : ""
                      }`}
                    />

                    <span>{comment.likeCount ?? 0}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isEmotionPending}
                    onClick={() =>
                      changeCommentEmotion({
                        commentId: comment.id,
                        action: "dislike",
                        isRemoving: comment.currentUserIsDissLike,
                      })
                    }
                    className={`flex items-center gap-2 disabled:opacity-50 ${
                      comment.currentUserIsDissLike
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                  >
                    <img
                      src={DissLike}
                      alt={isRtl ? "نپسندیدن" : "Dislike"}
                      className={`h-5 w-5 ${
                        comment.currentUserIsDissLike
                          ? "brightness-0 saturate-100 [filter:invert(20%)_sepia(90%)_saturate(6000%)_hue-rotate(345deg)]"
                          : ""
                      }`}
                    />

                    <span>{comment.disslikeCount ?? 0}</span>
                  </button>
                </div>

                {/* پاسخ‌های کامنت */}
                <CourseReplies courseId={courseId} commentId={comment.id} />
              </article>
            );
          })}
      </div>
    </section>
  );
};

export default CourseComment;
