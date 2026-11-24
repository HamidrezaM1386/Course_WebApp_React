import React, { useState } from "react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import InputField from "../../components/common/InputField";
import { toastSuccess } from "../../utils/showToast";
import pencilEditIcon from "../../assets/icon/dashboard/pencilEdit.svg";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const validationSchema = Yup.object({
    firstName: Yup.string().required("نام الزامی است"),
    lastName: Yup.string().required("نام  خانوادگی الزامی است"),
    phoneNumber: Yup.string().required("شماره همراه الزامی است"),
    email: Yup.string()
      .email("ایمیل معتبر وارد کنید")
      .required("ایمیل الزامی است"),
  });

  const handleSubmit = (values) => {
    console.log("اطلاعات پروفایل", values);
    toastSuccess("اطلاعات با موفقیت ذخیره شد");
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col gap-4.5 w-full h-full p-9.5">
      {/* top section */}
      <div className="flex flex-col items-center relative">
        <div className="relative">
          {/* profile */}
          <div className="flex flex-col items-center gap-4.5">
            <div className="w-27.5 h-27.5 rounded-full bg-warning overflow-hidden border-10 border-purple-primary shadow-lg">
              {/* profile picture */}
              <div className="w-full h-full bg-warning flex items-center justify-center text-default-light font-[DanaNumberBold] text-2xl">
                ب
              </div>
            </div>
            <h2 className="text-xl font-[DanaNumberBold] text-default-black mb-6">
              باقر
            </h2>
          </div>
          <button className="absolute bottom-16 left-2 bg-default-light w-8 h-8 rounded-full shadow-md flex items-center justify-center text-purple-primary cursor-pointer">
            <img src={pencilEditIcon} alt="pencilEditIcon" />
          </button>
        </div>
      </div>
      {/* form and map section */}
      <Formik
        initialValues={{
          firstName: "",
          lastName: "",
          phoneNumber: "",
          email: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values }) => (
          <Form className="flex flex-col justify-center items-center gap-12 w-full">
            <div className="flex justify-around min-[768px]:gap-46.5 gap-6 w-full max-[768px]:flex-wrap">
              <div className="flex flex-col gap-5 w-75 max-[1380px]:w-auto">
                <div>
                  <InputField
                    label={"نام"}
                    name={"firstName"}
                    placeholder={"نام خود را بنویسید"}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <InputField
                    label={"نام خانوادگی"}
                    name={"lastName"}
                    placeholder={"نام خانوادگی خود را بنویسید"}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-5 w-75 max-[1380px]:w-auto">
                <div>
                  <InputField
                    label={"شماره همراه"}
                    name={"phoneNumber"}
                    placeholder={"شماره همراه خود را بنویسید"}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <InputField
                    label={"ایمیل"}
                    name={"email"}
                    placeholder={"ایمیل خود را بنویسید"}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>
            <div className="w-full h-57 bg-gray-gray100 rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d800.7970670804998!2d53.06451599810456!3d36.59777447262983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8515a7cb36f467%3A0x8a63125684473844!2z2b7amNmI2YfYtNqv2KfZhyDYs9m-2YfYsQ!5e0!3m2!1sen!2s!4v1792693211130!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowfullscreen
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                title="نقشه"
              ></iframe>
            </div>

            <div className="w-full flex justify-end">
              <button
                type={isEditing ? "submit" : "button"}
                onClick={isEditing ? undefined : () => setIsEditing(true)}
                className="bg-purple-primary text-default-light px-8 py-3 rounded-4xl font-[DanaNumberBold] cursor-pointer transition-colors hover:bg-purple-primary-hover shadow-[0px_0px_12px_5px] shadow-purple-primary/50"
              >
                {isEditing ? "ذخیره اطلاعات" : "ویرایش اطلاعات"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Profile;
