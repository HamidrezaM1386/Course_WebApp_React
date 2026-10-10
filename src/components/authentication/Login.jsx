import React from "react";
import normalLaptopImage from "../../assets/images/normalLaptopImage.webp";
import logo from "../../assets/images/Logo.svg";
import { Field, Form, Formik } from "formik";
import InputField from "../common/InputField";
import homeStrokeRoundedSvg from "../../assets/icon/authentication/home-01-stroke-rounded 1.svg";
import rectangle5 from "../../assets/icon/authentication/Rectangle-5.svg";
import rectangle6 from "../../assets/icon/authentication/Rectangle-6.svg";

const Login = () => {
  return (
    <div>
      <main className="flex h-screen flex-row-reverse">
        {/* left section */}
        <div className="bg-[#AFB3FF] w-[41.25%] shrink-0 flex items-center">
          <div className="flex absolute left-[9%] w-150 h-147.5">
            <img src={normalLaptopImage} alt="normalLaptopImage" />
          </div>
        </div>
        {/* right section */}
        <div className="relative w-[58.75%] flex flex-col justify-center items-center font-[DanaNumber] overflow-hidden">
          {/* logo section */}
          <div className="flex items-center gap-2.5 h-12 top-7 right-9 absolute">
            <img src={logo} alt="logo" />
            <span className="text-xl text-[#6246DF] whitespace-nowrap">
              {" "}
              آکادمی کد نویسی بحر
            </span>
          </div>
          {/* progress bar */}
          <div className="flex flex-col items-center justify-center w-100 h-21 gap-3 absolute top-23.5 -m-4">
            {/* circles + line */}
            <div className="flex items-center w-full justify-between relative">
              <div className="flex h-9 w-9 border-2 border-[#6246DF] rounded-[50px] text-[#6246DF] items-center justify-center">
                1
              </div>
              <div className="flex-1 h-0.5 bg-[#BFBFBF] mx-0"></div>
              <div className="flex h-9 w-9 border-2 border-[#BFBFBF] rounded-[50px] text-[#BFBFBF] items-center justify-center">
                2
              </div>
            </div>
            {/* texts */}
            <div className="flex gap-33 whitespace-nowrap">
              <span className="text-[#6246DF]"> وارد کردن شماره همراه </span>
              <span className="text-[#BFBFBF]">
                {" "}
                تایید کد ارسال شده ی دو مرحله ای{" "}
              </span>
            </div>
          </div>
          {/* form section */}
          <div className="flex flex-col w-75" dir="rtl">
            <div className="flex flex-col gap-4.5">
              <h2 className="text-[32px]"> خوش برگشتی! </h2>
              <p className="text-[#707070]">
                لطفا شماره همراه یا ایمیل و رمزعبور خود را برای ورود به حساب
                کاربری را وارد کنید
              </p>
            </div>
            {/* form */}
            <Formik
              initialValues={{
                numberOrEmail: "",
                password: "",
                rememberMe: "",
              }}
              onSubmit={(values) => {
                console.log(values);
              }}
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
                  <button className="border border-[#6246DF] text-[#6246DF] rounded-4xl text-[10px] cursor-pointer w-31">
                    {" "}
                    رمز عبور را فراموش کردید؟{" "}
                  </button>
                </div>
              </Form>
            </Formik>
            <button className="bg-[#6246DF] text-white mt-7 w-full h-12 rounded-3xl cursor-pointer">
              {" "}
              ورود به حساب{" "}
            </button>
            <div className="flex justify-between pt-2.5">
              <span> حساب کاربری ندارید؟ </span>
              <span className="text-[#6246DF]"> ایجاد حساب کاربری </span>
            </div>
            <div className="flex items-center justify-center pt-3">
              <button className="border border-[#6246DF] text-[#6246DF] rounded-4xl text-sm cursor-pointer w-30 h-8 flex justify-around items-center">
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
    </div>
  );
};

export default Login;
