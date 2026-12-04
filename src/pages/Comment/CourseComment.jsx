import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import api from "../../service/api";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import Like from "../../assets/icon/course detail/Like.png";
import DissLike from "../../assets/icon/course detail/DissLike.png";
const validationSchema = yup.object({
  Title: yup.string().trim().required("لطفاً عنوان نظر را وارد کنید"),

  Describe: yup.string().trim().required("لطفاً متن نظر را وارد کنید"),
});

const CourseReplies = ({ courseId, commentId }) => {
  const queryClient = useQueryClient();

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
      toast.success("پاسخ شما ثبت شد");

      queryClient.invalidateQueries({
        queryKey: ["CourseReplies", courseId, commentId],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || error.message || "خطا در ثبت پاسخ",
      );
    },
  });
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
      <p className="mt-3 text-xs text-gray-500">در حال دریافت پاسخ‌ها...</p>
    );
  }

  if (isError) {
    return <p className="mt-3 text-xs text-red-500">خطا در دریافت پاسخ‌ها</p>;
  }

  return (
    <div className="mt-4 space-y-3 border-r-2 border-purple-primary pr-4">
      {replies.map((reply) => (
        <div
          key={reply.id}
          className="rounded-xl border border-gray-400/40 bg-default-gray p-4 shadow-sm"
        >
          <p className="font-semibold text-sm">{reply.author}</p>
          <p className="mt-2 text-sm">{reply.title}</p>
          <p className="mt-1 text-sm leading-7">{reply.describe}</p>
        </div>
      ))}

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
              placeholder="عنوان پاسخ..."
              className="w-full rounded-xl border border-light-gray bg-default-light p-3 text-sm"
            />

            {errors.Title && touched.Title && (
              <p className="text-xs text-red-500">{errors.Title}</p>
            )}

            <Field
              as="textarea"
              name="Describe"
              rows={3}
              placeholder="پاسخت رو بنویس..."
              className="w-full resize-none rounded-xl border border-light-gray bg-default-light p-3 text-sm"
            />

            {errors.Describe && touched.Describe && (
              <p className="text-xs text-red-500">{errors.Describe}</p>
            )}

            <button
              type="submit"
              disabled={isReplyPending}
              className="rounded-xl bg-purple-primary px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
            >
              {isReplyPending ? "در حال ارسال..." : "ارسال پاسخ"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

const CourseComment = ({ courseId }) => {
  const queryClient = useQueryClient();

  // دریافت کامنت‌های دوره
  const {
    data: comments = [],
    isLoading,
    isError,
    error,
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
      console.log("Comment Response:", response.data);
      return response.data;
    },

    onSuccess: (data) => {
      console.log("Comment Response:", data);
      if (data?.success === false) {
        toast.error(data.message || "ثبت کامنت ناموفق بود");
        return;
      }

      toast.success("کامنت شما بعد از تایید توسط ادمین نمایش داده خواهد شد");

      queryClient.invalidateQueries({
        queryKey: ["CourseComments", courseId],
      });
    },

    onError: (error) => {
      console.error("Comment Error:", error);
      console.error("API Response:", error.response?.data);

      toast.error(
        error.response?.data?.message || error.message || "خطا در ارسال کامنت",
      );
    },
  });
  const getReplies = (commentId) => ({
    queryKey: ["CourseReplies", courseId, commentId],
    queryFn: async () => {
      const response = await api.get(
        `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`,
      );

      return Array.isArray(response.data) ? response.data : [];
    },
    enabled: Boolean(courseId && commentId),
  });
  // like disslike comment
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
          variables.isRemoving ? "نظر شما حذف شد" : "نظر شما با موفقیت ثبت شد",
        );

        queryClient.invalidateQueries({
          queryKey: ["CourseComments", courseId],
        });
      },

      onError: (error) => {
        toast.error(
          error.response?.data?.message || error.message || "خطا در ثبت واکنش",
        );
      },
    });
  // edit comment
  const [editingCommentId, setEditingCommentId] = useState(null);

  const token = localStorage.getItem("token");

  const payload = JSON.parse(atob(token.split(".")[1]));

  const currentUserId = payload.accounts?.[0]?.id;

  console.log("Current User ID:", currentUserId);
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
      toast.success("کامنت با موفقیت ویرایش شد");

      setEditingCommentId(null);

      queryClient.invalidateQueries({
        queryKey: ["CourseComments", courseId],
      });
    },

    onError: () => {
      toast.error("ویرایش کامنت ناموفق بود");
    },
  });
  return (
    <section className="mt-12 w-full" dir="rtl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-default-black">نظرات کاربران</h2>

        <p className="mt-2 text-sm text-default-black">
          نظرات کاربران درباره این دوره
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
            toast.error("شناسه دوره معتبر نیست");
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
              ثبت نظر جدید
            </h3>

            <Field
              name="Title"
              type="text"
              placeholder="عنوان نظر..."
              className="mb-2 w-full rounded-xl border border-light-gray bg-default-gray p-4 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Title && touched.Title && (
              <p className="mb-3 text-xs text-red-500">{errors.Title}</p>
            )}

            <Field
              as="textarea"
              name="Describe"
              placeholder="نظر خودت رو درباره این دوره بنویس..."
              rows={4}
              className="w-full resize-none rounded-xl border border-light-gray bg-default-gray p-4 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Describe && touched.Describe && (
              <p className="mt-2 text-xs text-red-500">{errors.Describe}</p>
            )}
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs text-default-black">
                نظرت رو با بقیه به اشتراک بذار
              </span>

              <button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-purple-primary px-7 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending ? "در حال ارسال..." : "ارسال نظر"}
              </button>
            </div>
          </Form>
        )}
      </Formik>

      {/* لیست کامنت‌ها */}
      <div className="mt-8 space-y-4">
        <h3 className="text-lg font-bold text-default-black">
          نظرات کاربران ({comments.length})
        </h3>

        {isLoading && (
          <p className="py-5 text-center text-sm text-gray-500">
            در حال دریافت نظرات...
          </p>
        )}

        {isError && (
          <p className="py-5 text-center text-sm text-red-500">
            دریافت نظرات با خطا مواجه شد.
          </p>
        )}

        {!isLoading && !isError && comments.length === 0 && (
          <p className="rounded-xl bg-default-light p-5 text-center text-sm text-gray-500">
            هنوز نظری برای این دوره ثبت نشده است.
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
                    {isMyComment && (
                      <button
                        type="button"
                        onClick={() => setEditingCommentId(comment.id)}
                        className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-4 py-1.5 text-sm font-medium text-blue-600 transition-all hover:bg-blue-600 hover:text-white"
                      >
                        ویرایش
                      </button>
                    )}

                    <p className="text-xs text-gray-500 whitespace-nowrap">
                      {new Date(comment.insertDate).toLocaleDateString("fa-IR")}
                    </p>
                  </div>

                  {editingCommentId === comment.id ? (
                    <Formik
                      key={comment.id}
                      initialValues={{
                        Title: comment.title,
                        Describe: comment.describe,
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
                              placeholder="عنوان کامنت"
                              className="w-full rounded-lg border p-3"
                            />

                            {errors.Title && touched.Title && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.Title}
                              </p>
                            )}
                          </div>

                          <div>
                            <Field
                              as="textarea"
                              name="Describe"
                              placeholder="متن کامنت"
                              className="w-full rounded-lg border p-3"
                              rows="4"
                            />

                            {errors.Describe && touched.Describe && (
                              <p className="text-red-500 text-xs mt-1">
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
                                ? "در حال ذخیره..."
                                : "ذخیره تغییرات"}
                            </button>

                            <button
                              type="button"
                              onClick={() => setEditingCommentId(null)}
                              className="rounded-lg border px-4 py-2"
                            >
                              انصراف
                            </button>
                          </div>
                        </Form>
                      )}
                    </Formik>
                  ) : (
                    <>
                      <h4 className="mt-4 text-base font-bold text-default-black">
                        {comment.title}
                      </h4>

                      <p className="mt-2 text-sm leading-8 text-default-black">
                        {comment.describe}
                      </p>
                    </>
                  )}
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
                      alt="Like"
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
                      alt="Dislike"
                      className={`h-5 w-5 ${
                        comment.currentUserIsDissLike
                          ? "brightness-0 saturate-100 [filter:invert(20%)_sepia(90%)_saturate(6000%)_hue-rotate(345deg)]"
                          : ""
                      }`}
                    />
                    <span>{comment.disslikeCount ?? 0}</span>
                  </button>
                </div>

                <CourseReplies courseId={courseId} commentId={comment.id} />
              </article>
            );
          })}
      </div>
    </section>
  );
};

export default CourseComment;
