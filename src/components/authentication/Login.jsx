import React from "react";
import normalLaptopImage from "../../assets/images/normalLaptopImage.webp";
import logo from "../../assets/images/Logo.svg";
import { Field, Form, Formik } from "formik";
import InputField from "../common/InputField";
import homeStrokeRoundedSvg from "../../assets/icon/authentication/home-01-stroke-rounded 1.svg";
import rectangle5 from "../../assets/icon/authentication/Rectangle-5.svg";
import rectangle6 from "../../assets/icon/authentication/Rectangle-6.svg";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

const Login = () => {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    numberOrEmail: Yup.string()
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
    console.log("values:", values);
    navigate("/verify-code");
  };

  return (
    <main className="flex min-h-screen flex-row-reverse">
      {/* left section */}
      <div className="bg-left-section-authentication w-[41.25%] shrink-0 relative flex items-center justify-center">
        <img
          src={normalLaptopImage}
          alt="normalLaptopImage"
          className="absolute w-[101%] h-auto max-w-none left-[22%]"
        />
      </div>
      {/* right section */}
      <div className="relative w-[58.75%] flex flex-col justify-center items-center font-[DanaNumber] overflow-hidden py-20">
        {/* logo section */}
        <div className="flex items-center gap-2.5 top-7 right-9 absolute">
          <img src={logo} alt="logo" />
          <span className="text-xl text-purple-primary whitespace-nowrap">
            {" "}
            آکادمی کد نویسی بحر
          </span>
        </div>
        {/* progress bar */}
        <div className="flex flex-col items-center justify-center w-100 gap-3 mb-10">
          {/* circles + line */}
          <div
            className="flex items-center w-full justify-between relative"
            dir="rtl"
          >
            <div className="flex h-9 w-9 border-2 border-purple-primary rounded-[50px] text-purple-primary items-center justify-center">
              1
            </div>
            <div className="flex-1 h-0.5 bg-medium-gray mx-0"></div>
            <div className="flex h-9 w-9 border-2 border-medium-gray rounded-[50px] text-medium-gray items-center justify-center">
              2
            </div>
          </div>
          {/* texts */}
          <div className="flex gap-33 whitespace-nowrap" dir="rtl">
            <span className="text-purple-primary"> وارد کردن شماره همراه </span>
            <span className="text-medium-gray">
              {" "}
              تایید کد ارسال شده ی دو مرحله ای{" "}
            </span>
          </div>
        </div>
        {/* form section */}
        <div className="flex flex-col w-75" dir="rtl">
          <div className="flex flex-col gap-4.5">
            <h2 className="text-[32px]"> خوش برگشتی! </h2>
            <p className="text-dark-gray">
              لطفا شماره همراه یا ایمیل و رمزعبور خود را برای ورود به حساب
              کاربری را وارد کنید
            </p>
          </div>
          {/* form */}
          <Formik
            initialValues={{
              numberOrEmail: "",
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
                name="numberOrEmail"
                placeholder=" شماره همراه یا ایمیل خود را بنویسید "
              />
              <InputField
                label=" رمز عبور "
                name="password"
                type="password"
                placeholder=" رمز عبور خود را بنویسید "
              />
              <div className="flex justify-between h-7.5 mt-3.5">
                <InputField
                  className="flex-row-reverse text-sm items-center whitespace-nowrap h-auto"
                  label=" مرا به خاطر بسپار "
                  name="rememberMe"
                  type="checkbox"
                />
                <button className="border border-purple-primary text-purple-primary rounded-4xl text-[10px] cursor-pointer w-31">
                  {" "}
                  رمز عبور را فراموش کردید؟{" "}
                </button>
              </div>
              <button
                type="submit"
                className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer"
              >
                {" "}
                ورود به حساب{" "}
              </button>
            </Form>
          </Formik>
          <div className="flex justify-between items-center pt-2.5 h-9.5">
            <span> حساب کاربری ندارید؟ </span>
            <span className="text-purple-primary"> ایجاد حساب کاربری </span>
          </div>
          <div className="flex items-center justify-center pt-3">
            <button
              onClick={() => {
                navigate("/");
              }}
              className="border border-purple-primary text-purple-primary rounded-4xl text-sm cursor-pointer w-30 h-8 flex justify-around items-center"
            >
              <img src={homeStrokeRoundedSvg} alt="homeStrokeRoundedSvg" />
              صفحه اصلی
            </button>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-4 pointer-events-none w-75 h-50">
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
    </main>
  );
};

export default Login;
