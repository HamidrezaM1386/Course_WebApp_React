
import { useMutation } from "@tanstack/react-query";
import api from "../../service/api";
import { Formik, Form, Field } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";

const validationSchema = yup.object({
  Title: yup
    .string()
    .trim()
    .required("لطفاً عنوان نظر را وارد کنید"),

  Describe: yup
    .string()
    .trim()
    .required("لطفاً متن نظر را وارد کنید"),
});

const CourseComment = ({ courseId }) => {
  const { mutate, isPending } = useMutation({
    mutationKey: ["CommentAdding", courseId],

    mutationFn: async (data) => {
      const response = await api.post(
        "/Course/AddCommentCourse",
        data
      );

      return response.data;
    },

    onSuccess: (data) => {
      if (data?.success === false) {
        toast.error(
          data.message || "ثبت کامنت ناموفق بود"
        );
        return;
      }

      toast.success(
        "کامنت شما بعد از تایید توسط ادمین نمایش داده خواهد شد"
      );
    },

    onError: (error) => {
      console.error("Comment Error:", error);
      console.error("API Response:", error.response?.data);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "خطا در ارسال کامنت"
      );
    },
  });

  return (
    <section className="mt-12 w-full" dir="rtl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-default-black">
            نظرات کاربران
          </h2>

          <p className="mt-2 text-sm text-default-black">
            نظراتت رو درباره این دوره با بقیه به اشتراک بذار
          </p>
        </div>
      </div>

      <Formik
        initialValues={{
          Title: "",
          Describe: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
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
          <Form
            dir="rtl"
            className="rounded-2xl border border-light-gray bg-default-light p-5 shadow-sm"
          >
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
              <p className="mb-3 text-xs text-red-500">
                {errors.Title}
              </p>
            )}

            <Field
              as="textarea"
              name="Describe"
              placeholder="نظر خودت رو درباره این دوره بنویس..."
              rows={4}
              className="w-full resize-none rounded-xl border border-light-gray bg-default-gray p-4 text-sm outline-none focus:border-purple-primary"
            />

            {errors.Describe && touched.Describe && (
              <p className="mt-2 text-xs text-red-500">
                {errors.Describe}
              </p>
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
    </section>
  );
};

export default CourseComment;
