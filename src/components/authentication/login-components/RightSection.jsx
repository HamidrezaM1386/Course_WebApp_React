import logo from "../../../assets/images/Logo.svg";
import { Form, Formik } from "formik";
import InputField from "../../common/InputField";
import homeStrokeRoundedSvg from "../../../assets/icon/authentication/home-01-stroke-rounded 1.svg";
import rectangle5 from "../../../assets/icon/authentication/Rectangle-5.svg";
import rectangle6 from "../../../assets/icon/authentication/Rectangle-6.svg";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useLogin } from "../../../queries/useAuth";

const RightSection = () => {
  const navigate = useNavigate();

  const { mutate, isPending, isError, error } = useLogin({
    onSuccess: (data) => {
      console.log("لاگین موفق", data);
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      navigate("/login/verify-code", {
        state: {
          phoneOrGmail: data.phoneOrGmail,
        },
      });
    },
    onError: (err) => {
      console.error(
        "خطا در مرحله اول لاگین ",
        err.response?.data || err.message,
      );
    },
  });

  const validationSchema = Yup.object({
    phoneOrGmail: Yup.string()
      .required(" شماره همراه یا ایمیل الزامی است ")
      .test(
        "email-or-phone",
        " شماره همراه یا ایمیل معتبر وارد کنید ",
        (value) => {
          if (!value) return false;
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          const phoneRegex = /^09[0-9]{9}$/;
          return emailRegex.test(value) || phoneRegex.test(value);
        },
      ),
    password: Yup.string()
      .required(" رمز عبور الزامی است ")
      .min(8, " رمز عبور باید حداقل 8 کاراکتر باشد "),
  });

  const handleSubmit = (values) => {
    console.log(" در حال لاگین... ", values);
    mutate({
      phoneOrGmail: values.phoneOrGmail,
      password: values.password,
      rememberMe: values.rememberMe,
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
        <button
          onClick={() => {
            navigate("/");
          }}
          className="lg:hidden border border-purple-primary text-purple-primary rounded-4xl text-sm cursor-pointer w-30 h-8 flex justify-around items-center shrink-0 font-[DanaNumberBold]"
        >
          <img src={homeStrokeRoundedSvg} alt="homeStrokeRoundedSvg" />
          صفحه اصلی
        </button>
      </div>
      {/* progress bar */}
      <div className="relative w-full max-w-md lg:w-100 pb-16 lg:pb-20 mb-8 lg:mb-10 mt-4.5">
        {/* circles + line */}
        <div className="flex items-center w-full justify-between" dir="rtl">
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base relative shrink-0 font-[DanaNumberBold]">
            1
            <span className="absolute top-full right-0 lg:-right-13.75 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap">
              وارد کردن شماره همراه
            </span>
          </div>
          <div className="flex-1 h-0.5 bg-medium-gray mx-0"></div>
          <div className="flex h-9 w-9 border-2 border-medium-gray rounded-full text-medium-gray items-center justify-center text-sm lg:text-base relative shrink-0">
            2
            <span className="absolute top-full left-0 lg:-left-21 mt-3 text-medium-gray text-xs lg:text-base whitespace-nowrap">
              تایید کد ارسال شده دو مرحله‌ای{" "}
            </span>
          </div>
        </div>
      </div>

      {/* form section */}
      <div className="flex flex-col w-full max-w-md lg:w-75 mb-31" dir="rtl">
        <div className="flex flex-col gap-4.5">
          <h2 className="text-[32px] font-[KalamehNumberBold]">
            {" "}
            خوش برگشتی!{" "}
          </h2>
          <p className="text-dark-gray">
            لطفا شماره همراه یا ایمیل و رمزعبور خود را برای ورود به حساب کاربری
            را وارد کنید
          </p>
        </div>
        {/* form */}
        <Formik
          initialValues={{
            phoneOrGmail: "",
            password: "",
            rememberMe: false,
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
              label=" شماره همراه یا ایمیل "
              name="phoneOrGmail"
              placeholder=" شماره همراه یا ایمیل خود را بنویسید "
            />
            <InputField
              label=" رمز عبور "
              name="password"
              type="password"
              placeholder=" رمز عبور خود را بنویسید "
            />
            {isError && (
              <p className="text-error text-xs pr-2">
                {error.response?.data?.message ||
                  " ایمیل یا رمز عبور اشتباه است "}
              </p>
            )}
            <div className="flex justify-between h-7.5 mt-3.5">
              <InputField
                className="flex-row-reverse text-sm items-center whitespace-nowrap h-auto"
                label=" مرا به خاطر بسپار "
                name="rememberMe"
                type="checkbox"
              />
              <Link
                to={"/forgot-password"}
                className=" flex items-center justify-center border border-purple-primary text-purple-primary rounded-4xl text-[10px] cursor-pointer w-31 font-[DanaNumberBold]"
              >
                رمز عبور را فراموش کردید؟
              </Link>
            </div>
            <button
              type="submit"
              className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer font-[DanaNumberBold]"
            >
              {isPending ? " در حال ورود... " : " ورود به حساب "}
            </button>
          </Form>
        </Formik>
        <div className="flex justify-between items-center pt-4.5 lg:pt-2.5 h-9">
          <span className="text-default-black"> حساب کاربری ندارید؟ </span>
          <Link to={"/register"} className="text-purple-primary cursor-pointer">
            {" "}
            ایجاد حساب کاربری{" "}
          </Link>
        </div>
        <div className="hidden lg:flex items-center justify-center pt-3">
          <button
            onClick={() => {
              navigate("/");
            }}
            className="border border-purple-primary text-purple-primary rounded-4xl text-sm cursor-pointer w-30 h-8 flex justify-around items-center font-[DanaNumberBold]"
          >
            <img src={homeStrokeRoundedSvg} alt="homeStrokeRoundedSvg" />
            صفحه اصلی
          </button>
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
