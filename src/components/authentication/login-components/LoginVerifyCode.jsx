import LeftSection from "../common/LeftSection";
import normalLaptopImage from "../../../assets/images/normalLaptopImage.webp";
import RightSection from "../../authentication/login-components/login-verify-code-components/RightSection";

const VerifyCode = () => {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row-reverse">
      {/* left section */}
      <LeftSection image={normalLaptopImage} />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default VerifyCode;
