import LeftSection from "../common/LeftSection";
import RightSection from "../../authentication/forgot-password-components/reset-password-components/RightSection";
import forgotPasswordLaptopImage from "../../../assets/images/forgotPasswordLaptopImage.webp";

const ResetPassword = () => {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row-reverse">
      {/* left section */}
      <LeftSection image={forgotPasswordLaptopImage} />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default ResetPassword;
