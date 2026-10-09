import React from "react";
import normalLaptopImage from "../../assets/images/normalLaptopImage.webp";
import logo from "../../assets/images/Logo.svg";
import { Field, Form, Formik } from "formik";

const Login = () => {
  return (
    <div>
      <main className="flex h-screen flex-row-reverse">
        {/* left section */}
        <div className="bg-[#AFB3FF] w-[41.25%] shrink-0 relative flex items-center">
          <div className="flex absolute left-[22%]">
            <img src={normalLaptopImage} alt="normalLaptopImage" />
          </div>
        </div>
        {/* right section */}
        <div className="relative w-[58.75%] flex flex-col">
          {/* logo section */}
          <div className="flex items-center gap-2.5 h-auto top-8 right-8 absolute">
            <span className="text-xl text-[#6246DF] whitespace-nowrap">
              {" "}
              آکادمی کد نویسی بحر
            </span>
            <img src={logo} alt="logo" />
          </div>
          {/* progress bar */}
          <div className="flex flex-col items-center justify-center top-23.5 right-42 w-140 h-21 gap-3 absolute">
            {/* circles */}
            <div className="flex gap-55.5">
              <div className="h-9 w-9 border border-[#6246DF] rounded-[50px] text-[#6246DF]">
                1
              </div>
              <div className="h-9 w-9 border border-[#BFBFBF] rounded-[50px] text-[#BFBFBF]">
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
          <div
            className="flex flex-col top-55 right-73 w-75 absolute"
            dir="rtl"
          >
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
              }}
              onSubmit={(values) => {
                console.log(values);
              }}
            >
              <Form>
                {/* form group */}
                <div>
                  <label htmlFor="nameOrEmail" className="text-[#2F2F2F]">
                    {" "}
                    شماره همراه یا ایمیل{" "}
                  </label>
                  <Field type="text" placeholder=" نام خود را بنویسید " />
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
