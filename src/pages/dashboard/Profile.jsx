import React, { useState, useRef } from "react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import InputField from "../../components/common/InputField";
import { toastSuccess, toastError } from "../../utils/showToast";
import pencilEditIcon from "../../assets/icon/dashboard/pencilEdit.svg";
import {
  useProfileInfo,
  useUpdateProfile,
  useUploadProfileImage,
} from "../../queries/useProfile";
import ProfileSkeleton from "../../components/common/ProfileSkeleton";
const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const { data: profile, isLoading, isError, refetch } = useProfileInfo();
  const updateMutation = useUpdateProfile();
  const uploadMutation = useUploadProfileImage();

  const validationSchema = Yup.object({
    firstName: Yup.string().required("نام الزامی است"),
    lastName: Yup.string().required("نام  خانوادگی الزامی است"),
    phoneNumber: Yup.string().required("شماره همراه الزامی است"),
    email: Yup.string()
      .email("ایمیل معتبر وارد کنید")
      .required("ایمیل الزامی است"),
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (values) => {
    try {
      if (profileImage) {
        await uploadMutation.mutateAsync(profileImage);
        setProfileImage(null);
        setPreviewUrl(null);
      }

      await updateMutation.mutateAsync({
        firstName: values.firstName,
        lastName: values.lastName,
      });

      toastSuccess("اطلاعات با موفقیت ذخیره شد");
      setIsEditing(false);
      refetch();
    } catch (error) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message || "مشکلی در ذخیره اطلاعات پیش آمد";
      toastError(errorMessage);
    }
  };

  if (isLoading) return <ProfileSkeleton />;
  if (isError)
    return (
      <div className="p-9.5 text-center text-error">خطا در دریافت اطلاعات!</div>
    );

  const initialValues = {
    firstName: profile?.fName || "",
    lastName: profile?.lName || "",
    phoneNumber: profile?.phoneNumber || "",
    email: profile?.gmail || profile?.userName || "",
  };

  const savedImage = profile?.userPicture?.at(-1)?.puctureAddress;

  const displayImage = previewUrl || savedImage;

  return (
    <div className="flex flex-col gap-4.5 w-full h-full p-9.5">
      {/* top section */}
      <div className="flex flex-col items-center relative">
        <div className="relative">
          {/* profile */}
          <div className="flex flex-col items-center gap-4.5">
            <div className="w-27.5 h-27.5 rounded-full bg-warning overflow-hidden border-10 border-purple-primary shadow-lg">
              {/* profile picture */}
              {displayImage ? (
                <img
                  src={displayImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              ) : (
                <div className="w-full h-full bg-warning flex items-center justify-center text-default-light font-[DanaNumberBold] text-2xl">
                  {profile?.fName?.charAt(0) || "ب"}
                </div>
              )}
            </div>
            <h2 className="text-xl font-[DanaNumberBold] text-default-black mb-6">
              {profile?.fName} {profile?.lName}
            </h2>
          </div>

          <button
            type="button"
            disabled={!isEditing}
            onClick={() => fileInputRef.current?.click()}
            className={`absolute bottom-16 left-2 bg-default-light w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all ${
              isEditing
                ? " text-purple-primary cursor-pointer hover:scale-110"
                : "text-gray-400 cursor-not-allowed opacity-50"
            }`}
          >
            <img
              src={pencilEditIcon}
              alt="pencilEditIcon"
              className={isEditing ? "" : "opacity-50"}
            />
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
            disabled={!isEditing}
          />
        </div>
      </div>

      {/* form and map section */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {() => (
          <Form className="flex flex-col justify-center items-center gap-12 w-full">
            <div className="flex justify-around min-[768px]:gap-46.5 gap-5 w-full max-[768px]:flex-wrap">
              <div className="flex flex-col gap-5 w-75 max-[1380px]:w-auto">
                <InputField
                  label={"نام"}
                  name={"firstName"}
                  placeholder={"نام خود را بنویسید"}
                  disabled={!isEditing}
                />
                <InputField
                  label={"نام خانوادگی"}
                  name={"lastName"}
                  placeholder={"نام خانوادگی خود را بنویسید"}
                  disabled={!isEditing}
                />
              </div>
              <div className="flex flex-col gap-5 w-75 max-[1380px]:w-auto">
                <InputField
                  label={"شماره همراه"}
                  name={"phoneNumber"}
                  placeholder={"شماره همراه خود را بنویسید"}
                  disabled={!isEditing}
                />
                <InputField
                  label={"ایمیل"}
                  name={"email"}
                  placeholder={"ایمیل خود را بنویسید"}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="w-full h-57 bg-gray-gray100 rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d800.7970670804998!2d53.06451599810456!3d36.59777447262983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8515a7cb36f467%3A0x8a63125684473844!2z2b7amNmI2YfYtNqv2KfZhyDYs9m-2YfYsQ!5e0!3m2!1sen!2s!4v1792693211130!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="نقشه"
              ></iframe>
            </div>

            <div className="w-full flex justify-end">
              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="bg-purple-primary text-default-light px-8 py-3 rounded-4xl font-[DanaNumberBold] cursor-pointer transition-colors hover:bg-purple-primary-hover shadow-[0px_0px_12px_5px] shadow-purple-primary/50"
              >
                {!isEditing ? "ویرایش اطلاعات" : "لغو ویرایش"}
              </button>

              {isEditing && (
                <button
                  type="submit"
                  className="bg-success text-default-light px-8 py-3 rounded-4xl font-[DanaNumberBold] cursor-pointer transition-colors hover:bg-success/60 shadow-[0px_0px_12px_5px] shadow-success/50 mr-2"
                  disabled={
                    updateMutation.isPending || uploadMutation.isPending
                  }
                >
                  {updateMutation.isPending || uploadMutation.isPending
                    ? "در حال ذخیره..."
                    : "ذخیره اطلاعات"}
                </button>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Profile;
