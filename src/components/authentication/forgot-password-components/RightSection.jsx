import logo from "../../../assets/images/Logo.svg";
import { Form, Formik } from "formik";
import InputField from "../../common/InputField";
import homeStrokeRoundedSvg from "../../../assets/icon/authentication/home-01-stroke-rounded 1.svg";
import rectangle5 from "../../../assets/icon/authentication/Rectangle-5.svg";
import rectangle6 from "../../../assets/icon/authentication/Rectangle-6.svg";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useForgetPassword } from "../../../queries/useAuth";
import { toastSuccess, toastError } from "../../../utils/showToast";

const RightSection = () => {
  // const navigate = useNavigate();

  const { mutate, isPending } = useForgetPassword({
    onSuccess: (data, variables) => {
      console.log(" لینک بازیابی ارسال شد ", data);
      localStorage.setItem("resetEmail", variables.email);
      toastSuccess(" لینک بازیابی به ایمیل شما ارسال شد ");
    },
    onError: (err) => {
      console.error(" خطا در ارسال لینک ", err.response?.data || err.message);
      toastError(
        err.response?.data?.message || " خطا در ارسال لینک. دوباره تلاش کنید ",
      );
    },
  });

  const validationSchema = Yup.object({
    email: Yup.string()
      .required(" ایمیل الزامی است ")
      .email(" ایمیل معتبر وارد کنید "),
  });

  const handleSubmit = (values) => {
    console.log(" در حال ارسال... ", values);
    mutate({
      email: values.email,
      baseUrl: "http://localhost:5173/forgot-password/reset-password",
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
          to={"/"}
          className="lg:hidden border border-purple-primary text-purple-primary rounded-4xl text-sm cursor-pointer w-30 h-8 flex justify-around items-center shrink-0 font-[DanaNumberBold]"
        >
          <img src={homeStrokeRoundedSvg} alt="homeStrokeRoundedSvg" />
          صفحه اصلی
        </Link>
      </div>
      {/* progress bar */}
      <div className="relative w-full max-w-md lg:w-100 pb-16 lg:pb-20 mb-8 lg:mb-10 mt-4.5">
        {/* circles + line */}
        <div className="flex items-center w-full justify-between" dir="rtl">
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base relative shrink-0 font-[DanaNumberBold]">
            1
            <span className="absolute top-full right-0 lg:-right-8 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap">
              واردکردن ایمیل
            </span>
          </div>
          <div className="flex-1 h-0.5 bg-medium-gray mx-0"></div>
          <div className="flex h-9 w-9 border-2 border-medium-gray rounded-full text-medium-gray items-center justify-center text-sm lg:text-base relative shrink-0">
            2
            <span className="absolute top-full left-0 lg:-left-13 mt-3 text-medium-gray text-xs lg:text-base whitespace-nowrap">
              تعیین رمز عبور جدید
            </span>
          </div>
        </div>
      </div>

      {/* form section */}
      <div className="flex flex-col w-full max-w-md lg:w-75 mb-31" dir="rtl">
        <div className="flex flex-col gap-4.5 text-center">
          <h2 className="text-[32px] font-[KalamehNumberBold]">
            فراموشی رمزعبور!
          </h2>
          <p className="text-dark-gray">
            اگر رمزعبور خود را فراموش کرده‌اید ایمیل خود را وارد کنید تا لینک
            صفحه تغییر رمزعبور برای شما ارسال شود
          </p>
        </div>
        {/* form */}
        <Formik
          initialValues={{
            email: "",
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
              label=" ایمیل "
              name="email"
              placeholder=" ایمیل خود را بنویسید "
            />
            <button
              type="submit"
              disabled={isPending}
              className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer font-[DanaNumberBold] disabled:opacity-50"
            >
              {isPending ? " در حال بررسی... " : " دریافت لینک بازیابی "}
            </button>
          </Form>
        </Formik>
        <div className="hidden lg:flex items-center justify-center pt-3">
          <Link
            to={"/"}
            className="border border-purple-primary text-purple-primary rounded-4xl text-sm cursor-pointer w-30 h-8 flex justify-around items-center font-[DanaNumberBold]"
          >
            <img src={homeStrokeRoundedSvg} alt="homeStrokeRoundedSvg" />
            صفحه اصلی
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
