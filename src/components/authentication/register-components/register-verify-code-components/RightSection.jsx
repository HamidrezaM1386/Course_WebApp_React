import logo from "../../../../assets/images/Logo.svg";
import { Form, Formik } from "formik";
import InputField from "../../../common/InputField";
import rectangleDark from "../../../../assets/icon/authentication/RegisterRightBottomDark.svg";
import rectangleLight from "../../../../assets/icon/authentication/RegisterRightBottomLight.svg";
import arrowLeft from "../../../../assets/icon/authentication/arrow-left.svg";
import purpleTick from "../../../../assets/icon/authentication/purple-tick.svg";
import { Link, useNavigate, useLocation } from "react-router-dom";
import * as Yup from "yup";
import {
  useVerifyMessage,
  useSendVerifyMessage,
} from "../../../../queries/useAuth";
import { toastSuccess, toastError } from "../../../../utils/showToast";
import { useState, useEffect } from "react";

const RightSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const gmail = location.state?.gmail || localStorage.getItem("registerEmail");

  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(true);

  useEffect(() => {
    if (!isTimerActive) return;

    if (timeLeft === 0) {
      setIsTimerActive(false);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isTimerActive]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const { mutate, isPending } = useVerifyMessage({
    onSuccess: (data) => {
      if (data.success === true) {
        toastSuccess("کد با موفقیت تایید شد");
        localStorage.removeItem("registerEmail");
        navigate("/register/verify-code/personal-info", {
          state: { gmail: gmail },
        });
      } else {
        toastError(data.message || "کد وارد شده نادرست است");
      }
    },
    onError: (err) => {
      toastError(err.response?.data?.message || " خطا در تایید کد ");
    },
  });

  const { mutate: resendCode, isPending: isResending } = useSendVerifyMessage({
    onSuccess: () => {
      toastSuccess(" کد تایید مجددا به ایمیل شما ارسال شد  ");
      setTimeLeft(60);
      setIsTimerActive(true);
    },
    onError: (err) => {
      console.error("خطا در تایید کد", err.response?.data || err.message);
      toastError(err.response?.data?.message || " خطا در ارسال مجدد کد ");
    },
  });

  const handleResend = () => {
    if (!gmail) {
      toastError(" ایمیل یافت نشد ");
      return;
    }
    resendCode({ gmail: gmail });
  };

  const validationSchema = Yup.object({
    verifyCode: Yup.string()
      .required(" وارد کردن کد الزامی است ")
      .length(6, " کد باید 6 رقم باشد ")
      .matches(/^[0-9]+$/, " کد فقط باید شامل اعداد باشد "),
  });

  const handleSubmit = (values) => {
    if (!gmail) {
      toastError(" ایمیل یافت نشد از مرحله اول شروع کنید ");
      return;
    }
    mutate({
      gmail: gmail,
      phoneNumber: "",
      verifyCode: values.verifyCode,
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
          to={"/register"}
          className="lg:hidden border-2 border-purple-primary text-purple-primary rounded-4xl cursor-pointer w-29 h-8 flex justify-center items-center shrink-0 font-[DanaNumberBold]"
        >
          بازگشت
          <img src={arrowLeft} alt="arrowLeft" />
        </Link>
      </div>
      {/* progress bar */}
      <div className="relative w-full max-w-md lg:max-w-none min-[1440px]:w-152 max-[1440px]:w-112 max-[1024px]:w-full pb-16 lg:pb-20 mb-8 lg:mb-10 mt-4.5">
        {/* circles + line */}
        <div className="flex items-center w-full justify-between" dir="rtl">
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base relative shrink-0 font-[DanaNumberBold]">
            <img className="scale-114" src={purpleTick} alt="" />
            <span className="hidden lg:block lg:absolute top-full right-0 lg:-right-8 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap">
              واردکردن ایمیل
            </span>
          </div>
          <div className="flex-1 h-0.5 bg-purple-primary"></div>
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base relative shrink-0">
            2
            <span className="hidden lg:block absolute top-full left-0 lg:-left-12 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap">
              تایید کد ارسال شده
            </span>
          </div>
          <div className="flex-1 h-0.5 bg-medium-gray"></div>
          <div className="flex h-9 w-9 border-2 border-medium-gray rounded-full text-medium-gray items-center justify-center text-sm lg:text-base relative shrink-0">
            3
            <span className="hidden lg:block absolute top-full left-0 lg:-left-14 mt-3 text-medium-gray text-xs lg:text-base whitespace-nowrap">
              واردکردن اطلاعات شخصی
            </span>
          </div>
        </div>
      </div>

      {/* form section */}
      <div className="flex flex-col w-full max-w-md lg:w-75 mb-70" dir="rtl">
        <div className="flex flex-col gap-4.5 text-center">
          <h2 className="text-[32px] font-[KalamehNumberBold]">
            تایید کد ارسال شده
          </h2>
          <p className="text-dark-gray">
            لطفا کد ارسال شده به ایمیل
            <span className="text-purple-secondary p-1">
              {gmail || "ایمیل خود"}
            </span>{" "}
            را وارد کنید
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
              label=" کد تایید "
              name="verifyCode"
              placeholder=" کد تایید خود را اینجا بنویسید "
              maxLength={6}
              inputMode="numeric"
            />
            <button
              type="button"
              onClick={handleResend}
              disabled={isTimerActive || isResending}
              className={`flex justify-center items-center w-57.5 h-9 font-[DanaNumberBold] rounded-3xl mx-auto transition-colors
                ${
                  isTimerActive || isResending
                    ? "bg-gray-gray100 text-purple-primary cursor-not-allowed"
                    : "bg-purple-primary text-white cursor-pointer hover:bg-purple-primary/90"
                }
                `}
              dir="rtl"
            >
              {isResending
                ? " در حال ارسال... "
                : isTimerActive
                  ? `ارسال مجدد کد تایید ${formatTime(timeLeft)}`
                  : " ارسال مجدد کد تایید  "}
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer font-[DanaNumberBold]"
            >
              {isPending ? "در حال بررسی..." : "ادامه"}
            </button>
          </Form>
        </Formik>
        <div className="hidden lg:flex items-center justify-center pt-3">
          <Link
            to={"/register"}
            className="border-2 border-purple-primary text-purple-primary rounded-4xl cursor-pointer w-29 h-8 flex justify-center items-center font-[DanaNumberBold]"
          >
            بازگشت
            <img src={arrowLeft} alt="arrowLeft" />
          </Link>
        </div>
      </div>
      <div className="hidden lg:block absolute bottom-0 right-0 w-131 h-68 pointer-events-none">
        <img
          src={rectangleDark}
          alt="rectangleDark"
          className="absolute bottom-0 right-0 max-w-none"
        />
        <img
          src={rectangleLight}
          alt="rectangleLight"
          className="absolute bottom-0 right-0 max-w-none"
        />
      </div>
    </div>
  );
};

export default RightSection;
