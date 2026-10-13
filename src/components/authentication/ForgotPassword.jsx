import LeftSection from "./common/LeftSection";
import RightSection from "./forgot-password-components/RightSection";
import forgotPasswordLaptopImage from "../../assets/images/forgotPasswordLaptopImage.webp";

const ForgotPassword = () => {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row-reverse">
      {/* left section */}
      <LeftSection image={forgotPasswordLaptopImage} />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default ForgotPassword;
