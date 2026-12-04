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

// فعلاً مقدار IP در اینجا خالی است؛ اگر API آن را اجباری اعتبارسنجی کند
// باید مقدار واقعی مورد انتظار بک‌اند را به این متغیر بدهیم.
const userIpAddress = "";

const BlogReplies = ({ newsId, commentId }) => {
  const queryClient = useQueryClient();
  const currentUserId = getCurrentUser();

  const {
    data: replies = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["BlogReplies", newsId, commentId],

    queryFn: async () => {
      console.log("========== GET REPLIES ==========");
      console.log("newsId:", newsId);
      console.log("commentId:", commentId);

      if (!commentId) {
        throw new Error("شناسه کامنت اصلی وجود ندارد");
      }

      try {
        const response = await api.get(
          `/News/GetRepliesComments?Id=${commentId}`,
        );

        console.log("GET STATUS:", response.status);
        console.log("GET RESPONSE:", response.data);

        const result = response.data;

        if (Array.isArray(result)) {
          return result;
        }

        if (Array.isArray(result?.data)) {
          return result.data;
        }

        if (Array.isArray(result?.items)) {
          return result.items;
        }

        if (Array.isArray(result?.data?.items)) {
          return result.data.items;
        }

        console.warn("ساختار پاسخ API آرایه نیست:", result);
        return [];
      } catch (error) {
        console.error("GET REPLIES ERROR:", error);
        console.error("GET ERROR STATUS:", error.response?.status);
        console.error("GET ERROR DATA:", error.response?.data);
        console.error("GET ERROR URL:", error.config?.url);

        throw error;
      }
    },

    enabled: Boolean(newsId && commentId),
  });

  const { mutate: addReply, isPending: isReplyPending } = useMutation({
    mutationFn: async (values) => {
      console.log("========== CREATE REPLY ==========");
      console.log("newsId:", newsId);
      console.log("commentId:", commentId);
      console.log("currentUserId:", currentUserId);
      console.log("form values:", values);

      if (!newsId || !commentId) {
        throw new Error("شناسه خبر یا کامنت معتبر نیست");
      }

      if (!currentUserId) {
        throw new Error("شناسه کاربر پیدا نشد؛ دوباره وارد حساب شو");
      }

      const payload = {
        newsId,
        parentId: commentId,
        userIpAddress,
        title: values.Title.trim(),
        describe: values.Describe.trim(),
        userId: currentUserId,
      };

      console.log("CREATE REPLY PAYLOAD:", payload);

      try {
        const response = await api.post(
          "/News/CreateNewsReplyComment",
          payload,
        );

        console.log("POST STATUS:", response.status);
        console.log("POST RESPONSE:", response.data);

        if (response.data?.success === false) {
          throw new Error(
            response.data?.message || "ثبت پاسخ توسط سرور ناموفق بود",
          );
        }

        return response.data;
      } catch (error) {
        console.error("POST REPLY ERROR:", error);
        console.error("POST ERROR STATUS:", error.response?.status);
        console.error("POST ERROR DATA:", error.response?.data);
        console.error("POST ERROR URL:", error.config?.url);
        console.error("POST ERROR PAYLOAD:", error.config?.data);

        throw error;
      }
    },

    onSuccess: () => {
      toast.success("پاسخ شما ثبت شد");

      queryClient.invalidateQueries({
        queryKey: ["BlogReplies", newsId, commentId],
      });
    },

    onError: (error) => {
      console.error("FINAL REPLY ERROR:", error);

      toast.error(
        error.response?.data?.message || error.message || "خطا در ثبت پاسخ",
      );
    },
  });

  return (
    <div className="mt-4 space-y-3 border-r-2 border-purple-primary pr-4">
      {isLoading && (
        <p className="text-sm text-gray-500">در حال دریافت پاسخ‌ها...</p>
      )}

      {isError && (
        <p className="text-sm text-red-500">
          دریافت پاسخ‌ها ناموفق بود: {error?.message}
        </p>
      )}

      {!isLoading && !isError && replies.length === 0 && (
        <p className="text-sm text-gray-500">پاسخی یافت نشد.</p>
      )}
      {replies.map((reply) => (
        <div
          key={reply.id}
          className="rounded-xl border border-gray-400/40 bg-default-gray p-4 shadow-sm"
        >
          <p className="font-semibold text-sm">
            {reply.userFullName || reply.author || "کاربر"}
          </p>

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
          if (!currentUserId) {
            toast.error("ابتدا وارد حساب کاربری شوید");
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

const BlogComment = ({ newsId }) => {
  console.log("2. BlogComment newsId:", newsId);
  const queryClient = useQueryClient();
  const currentUserId = getCurrentUser();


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
        toast.error(data.message || "ثبت کامنت ناموفق بود");
        return;
      }

      toast.success("کامنت شما بعد از تایید توسط ادمین نمایش داده خواهد شد");

      queryClient.invalidateQueries({
        queryKey: ["BlogComments", newsId],
      });
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || error.message || "خطا در ارسال کامنت",
      );
    },
  });

  // لایک و دیسلایک
  const { mutate: changeCommentEmotion, isPending: isEmotionPending } =
    useMutation({
      mutationFn: async ({ commentId, action, isRemoving, deleteEntityId }) => {
        if (isRemoving) {
          if (!deleteEntityId) {
            throw new Error("شناسه واکنش برای حذف در اطلاعات کامنت موجود نیست");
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
          variables.isRemoving ? "نظر شما حذف شد" : "نظر شما با موفقیت ثبت شد",
        );

        queryClient.invalidateQueries({
          queryKey: ["BlogComments", newsId],
        });
      },
      onError: (error) => {
        toast.error(
          error.response?.data?.message || error.message || "خطا در ثبت واکنش",
        );
      },
    });

 
  return (
    <section className="mt-12 w-full" dir="rtl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-default-black">نظرات کاربران</h2>
        <p className="mt-2 text-sm text-default-black">
          نظرات کاربران درباره این بلاگ
        </p>
      </div>

      {/* فرم ثبت کامنت */}
      <Formik
        initialValues={{ Title: "", Describe: "" }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          console.log("3. Submit newsId:", newsId);
          if (!newsId) {
            toast.error("شناسه بلاگ معتبر نیست");
            return;
          }

          if (!currentUserId) {
            toast.error("ابتدا وارد حساب کاربری شوید");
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
              placeholder="نظر خودت رو درباره این بلاگ بنویس..."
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
            هنوز نظری برای این بلاگ ثبت نشده است.
          </p>
        )}

        {!isLoading &&
          !isError &&
          comments.map((comment) => {
            console.log("Commnet accept:", comment.accept, comment);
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
                            "fa-IR",
                          )
                        : ""}
                    </p>
                  </div>

                  <h4 className="mt-4 text-base font-bold text-default-black">
                    {comment.title}
                  </h4>

                  <p className="mt-2 text-sm leading-8 text-default-black">
                    {comment.describe}
                  </p>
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
                        deleteEntityId: comment.currentUserDislikeId,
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
                    <span>{comment.dissLikeCount ?? 0}</span>
                  </button>
                </div>

                <BlogReplies newsId={newsId} commentId={comment.id} />
              </article>
            );
          })}
      </div>
    </section>
  );
};

export default BlogComment;
