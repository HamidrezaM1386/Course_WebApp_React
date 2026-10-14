import LeftSection from "./register-components/LeftSection";
import RightSection from "./register-components/RightSection";
import Other07reg from "../../assets/images/Other07-reg.webp";

const Login = () => {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row-reverse">
      {/* left section */}
      <LeftSection image={Other07reg} />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default Login;
