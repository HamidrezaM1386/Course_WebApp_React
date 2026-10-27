import logo from "../../../../assets/images/Logo.svg";
import { Form, Formik } from "formik";
import InputField from "../../../common/InputField";
import rectangle5 from "../../../../assets/icon/authentication/Rectangle-5.svg";
import rectangle6 from "../../../../assets/icon/authentication/Rectangle-6.svg";
import purpleTick from "../../../../assets/icon/authentication/purple-tick.svg";
import arrowLeft from "../../../../assets/icon/authentication/arrow-left.svg";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import * as Yup from "yup";
import { useResetPassword } from "../../../../queries/useAuth";
import { toastSuccess, toastError } from "../../../../utils/showToast";
import { useEffect, useState } from "react";

const RightSection = () => {
  const navigate = useNavigate();
  const { resetCode } = useParams();
  const location = useLocation();

  const email = location.state?.email || localStorage.getItem("resetEmail");

  const [isSuccess, setIsSuccess] = useState(false);

  const { mutate, isPending } = useResetPassword({
    onSuccess: (data) => {
      console.log(" پاسخ از سرور دریافت شد ", data);

      if (data.success === true) {
        console.log(" رمز عبور با موفقیت تغییر کرد ", data);
        toastSuccess(
          " رمز عبور شما با موفقیت تغییر کرد لطفا دوباره وارد شوید ",
        );
        localStorage.removeItem("resetEmail");

        console.log(" نمایش توست ");

        setTimeout(() => {
          console.log(" تایمز تمام شد ");
          navigate("/login");
        }, 1500);
      } else {
        console.error(" خطا از سمت سرور ", data.message);
        toastError(data.message || " خطایی رخ داد ");
      }
    },
    onError: (err) => {
      console.error(" خطا در تغییر رمز ", err.response?.data || err.message);
      toastError(
        err.response?.data?.message || " خطا در تغییر رمز. دوباره تلاش کنید ",
      );
    },
  });

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => navigate("/login"), 1500);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, navigate]);

  const validationSchema = Yup.object({
    password: Yup.string()
      .required(" وارد کردن رمز عبور جدید الزامی است ")
      .min(8, " رمز عبور باید حداقل 8 رقم باشد "),
    newPassword: Yup.string()
      .required(" تکرار رمز عبور جدید الزامی است ")
      .oneOf([Yup.ref("password")], " تکرار رمز عبور مطابقت ندارد "),
  });

  const handleSubmit = (values) => {
    console.log(" در حال تغییر رمز : ", values);
    console.log("resetCode", resetCode);
    console.log("email:", email);

    if (!email) {
      toastError(" ایمیل یافت نشد از مرحله اول شروع کنید ");
      return;
    }

    mutate({
      gmail: email,
      newPassword: values.password,
      resetValue: resetCode,
    });
  };

  return (
    <div className="relative w-full lg:w-[58.75%] flex flex-col justify-center items-center font-[DanaNumber] overflow-hidden px-6 py-10 lg:py-20 lg:px-0">
      {/* logo section */}
      <div className="flex items-center justify-between w-full max-w-md lg:max-w-none mb-9 lg:mb-0 lg:absolute lg:top-7 lg:right-9 lg:left-auto lg:w-auto lg:justify-end lg:gap-2.5">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="logo" />
          <span className="hidden lg:block text-xl text-purple-primary whitespace-nowrap">
            آکادمی کد نویسی بحر
          </span>
        </div>
        {/* this button shows only in mobile and tablet size */}
        <Link
          to={"/forgot-password"}
          className="lg:hidden border-2 border-purple-primary text-purple-primary rounded-4xl cursor-pointer w-29 h-8 flex justify-center items-center shrink-0 font-[DanaNumberBold]"
        >
          بازگشت
          <img src={arrowLeft} alt="arrowLeft" />
        </Link>
      </div>
      {/* progress bar */}
      <div className="relative w-full max-w-md lg:w-100 pb-16 lg:pb-20 mb-8 lg:mb-10 mt-4.5">
        {/* circles + line */}
        <div className="flex items-center w-full justify-between" dir="rtl">
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full items-center justify-center relative shrink-0 text-sm lg:text-base">
            <img className="w-9 h-9 scale-114" src={purpleTick} alt="tick" />
            <span className="absolute top-full right-0 lg:-right-8 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap font-[DanaNumberBold]">
              وارد کردن ایمیل
            </span>
          </div>
          <div className="flex-1 h-0.5 bg-purple-primary mx-0"></div>
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base relative shrink-0">
            2
            <span className="absolute top-full left-0 lg:-left-13 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap">
              تعیین رمز عبور جدید
            </span>
          </div>
        </div>
      </div>
      {/* form section */}
      <div className="flex flex-col w-full max-w-md lg:w-75 mb-31" dir="rtl">
        <div className="flex flex-col gap-4.5 text-center">
          <h2 className="text-[32px] font-[KalamehNumberBold]">
            رمزعبور جدید!
          </h2>
          <p className="text-dark-gray">رمزعبور جدید خود را وارد کنید </p>
        </div>
        {/* form */}
        <Formik
          initialValues={{
            password: "",
            newPassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          // onSubmit={(values) => {
          //   console.log(values);
          // }}
        >
          <Form className="flex flex-col pt-13 gap-5">
            {/* form group */}
            <InputField
              label=" رمزعبور جدید "
              name="password"
              type="password"
              placeholder=" رمزعبور جدید را بنویسید "
            />
            <InputField
              label=" تکرار رمزعبور جدید "
              name="newPassword"
              type="password"
              placeholder=" تکرار رمزعبور جدید را بنویسید "
            />
            <button
              type="submit"
              disabled={isPending}
              className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer font-[DanaNumberBold] disabled:opacity-50"
            >
              {isPending ? " در حال تغییر " : " تغییر رمز عبور "}
            </button>
          </Form>
        </Formik>
        <div className="hidden lg:flex items-center justify-center pt-3">
          <Link
            to="/forgot-password"
            className="border-2 border-purple-primary text-purple-primary rounded-4xl cursor-pointer w-29 h-8 flex justify-center items-center font-[DanaNumberBold]"
          >
            بازگشت
            <img src={arrowLeft} alt="arrowLeft" />
          </Link>
        </div>
      </div>
      <div className="hidden lg:block absolute -bottom-4 -right-4 pointer-events-none w-75 h-50">
        <img
          src={rectangle5}
          alt="rectangle5"
          className="absolute bottom-0 right-0 -translate-x-1 -translate-y-1"
        />
        <img
          src={rectangle6}
          alt="rectangle6"
          className="absolute bottom-0 right-0"
        />
      </div>
    </div>
  );
};

export default RightSection;
