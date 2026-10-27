import logo from "../../../assets/images/Logo.svg";
import { Form, Formik } from "formik";
import InputField from "../../common/InputField";
import homeStrokeRoundedSvg from "../../../assets/icon/authentication/home-01-stroke-rounded 1.svg";
import rectangleDark from "../../../assets/icon/authentication/RegisterRightBottomDark.svg";
import rectangleLight from "../../../assets/icon/authentication/RegisterRightBottomLight.svg";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useSendVerifyMessage } from "../../../queries/useAuth";
import { toastSuccess, toastError } from "../../../utils/showToast";

const RightSection = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useSendVerifyMessage({
    onSuccess: (data, variables) => {
      localStorage.setItem("registerEmail", variables.gmail);
      toastSuccess(" کد تایید به ایمیل ارسال شد ");
      navigate("/register/verify-code", {
        state: { gmail: variables.gmail },
      });
    },
    onError: (err) => {
      console.error("خطا در ارسال", err.response?.data || err.message);
      toastError(
        err.response?.data?.message || " خطا در ارسال کد دوباره تلاش کنید ",
      );
    },
  });

  const validationSchema = Yup.object({
    gmail: Yup.string()
      .required(" ایمیل الزامی است ")
      .email(" ایمیل معتبر وارد کنید "),
  });

  const handleSubmit = (values) => {
    console.log("در حال ارسال", values);
    mutate(values);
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
      <div className="relative w-full max-w-md lg:max-w-none min-[1440px]:w-152 max-[1440px]:w-112 max-[1024px]:w-full pb-16 lg:pb-20 mb-8 lg:mb-10 mt-4.5">
        {/* circles + line */}
        <div className="flex items-center w-full justify-between" dir="rtl">
          <div className="flex h-9 w-9 border-2 border-purple-primary rounded-full text-purple-primary items-center justify-center text-sm lg:text-base relative shrink-0 font-[DanaNumberBold]">
            1
            <span className="hidden lg:block lg:absolute top-full right-0 lg:-right-8 mt-3 text-purple-primary text-xs lg:text-base whitespace-nowrap">
              واردکردن ایمیل
            </span>
          </div>
          <div className="flex-1 h-0.5 bg-medium-gray"></div>
          <div className="flex h-9 w-9 border-2 border-medium-gray rounded-full text-medium-gray items-center justify-center text-sm lg:text-base relative shrink-0">
            2
            <span className="hidden lg:block absolute top-full left-0 lg:-left-12 mt-3 text-medium-gray text-xs lg:text-base whitespace-nowrap">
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
          <h2 className="text-[32px] font-[KalamehNumberBold]">خوش اومدی!</h2>
          <p className="text-dark-gray">
            لطفا ایمیل خود را وارد کنید تا کد تایید برای شما ارسال شود
          </p>
        </div>
        {/* form */}
        <Formik
          initialValues={{
            gmail: "",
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
              name="gmail"
              placeholder=" ایمیل خود را بنویسید "
            />
            <button
              type="submit"
              disabled={isPending}
              className="bg-purple-primary text-white mt-2 w-full h-12 rounded-3xl cursor-pointer font-[DanaNumberBold]"
            >
              {isPending ? "در حال ارسال..." : "ادامه"}
            </button>
          </Form>
        </Formik>
        <div className="flex justify-between items-center pt-4.5 lg:pt-2.5 h-9">
          <span className="text-default-black"> حساب کاربری دارید؟ </span>
          <Link to={"/login"} className="text-purple-primary cursor-pointer">
            ورود به حساب کاربری
          </Link>
        </div>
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
