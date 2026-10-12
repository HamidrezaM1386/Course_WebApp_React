import logo from "../../../assets/images/Logo.svg";
import { Form, Formik } from "formik";
import InputField from "../../common/InputField";
import homeStrokeRoundedSvg from "../../../assets/icon/authentication/home-01-stroke-rounded 1.svg";
import rectangle5 from "../../../assets/icon/authentication/Rectangle-5.svg";
import rectangle6 from "../../../assets/icon/authentication/Rectangle-6.svg";
import purpleTick from "../../../assets/icon/authentication/purple-tick.svg";
import arrowLeft from "../../../assets/icon/authentication/arrow-left.svg";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

const RightSection = () => {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    verifyCode: Yup.string()
      .required(" وارد کردن کد الزامی است ")
      .length(4, " کد باید 4 رقم باشد ")
      .matches(/^[0-9]+$/, " کد فقط باید شامل اعداد باشد "),
  });

  const handleSubmit = (values) => {
    console.log("values:", values);
    navigate("/");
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
            navigate("/login");
          }}
          className="lg:hidden border-2 border-purple-primary text-purple-primary rounded-4xl cursor-pointer w-29 h-8 flex justify-center items-center shrink-0"
        >
          بازگشت
          <img src={arrowLeft} alt="arrowLeft" />
        </button>
      </div>
      {/* progress bar */}
      <div className="flex flex-col items-center justify-center w-full max-w-md lg:w-100 gap-3 mb-8 lg:mb-10">
        {/* circles + line */}
        <div
          className="flex items-center w-full justify-between relative"
          dir="rtl"
        >
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base">
            <img className="w-9 h-9 scale-114" src={purpleTick} alt="tick" />
          </div>
          <div className="flex-1 h-0.5 bg-purple-primary mx-0"></div>
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base">
            2
          </div>
        </div>
        {/* texts */}
        <div
          className="flex w-full justify-between gap-2 whitespace-nowrap text-xs lg:text-base"
          dir="rtl"
        >
          <span className="text-purple-primary"> وارد کردن شماره همراه </span>
          <span className="text-purple-primary">
            تایید کد ارسال شده ی دو مرحله ای
          </span>
        </div>
      </div>
      {/* form section */}
      <div className="flex flex-col w-full max-w-md lg:w-75 mb-31" dir="rtl">
        <div className="flex flex-col gap-4.5">
          <h2 className="text-[32px] font-bold"> تایید کد دو مرحله‌ای! </h2>
          <p className="text-dark-gray text-center">
            کد دومرحله‌ای به شماره همراه شما ارسال شد لطفا کد را وارد کنید
          </p>
        </div>
        {/* form */}
        <Formik
          initialValues={{
            verifyCode: "",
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
              label=" تایید کد دو مرحله ای "
              name="verifyCode"
              placeholder=" کد دو مرحله ای را بنویسید"
              maxLength={4}
              inputMode="numeric"
            />
            <button
              type="submit"
              className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer"
            >
              ورود به حساب
            </button>
          </Form>
        </Formik>
        <div className="hidden lg:flex items-center justify-center pt-3">
          <button
            onClick={() => {
              navigate("/login");
            }}
            className="border-2 border-purple-primary text-purple-primary rounded-4xl cursor-pointer w-29 h-8 flex justify-center items-center"
          >
            بازگشت
            <img src={arrowLeft} alt="arrowLeft" />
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
