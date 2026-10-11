import LeftSection from "./login-components/LeftSection";
import RightSection from "./login-components/RightSection";
import normalLaptopImage from "../../assets/images/normalLaptopImage.webp";

const Login = () => {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row-reverse">
      {/* left section */}
      <LeftSection image={normalLaptopImage} />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default Login;
