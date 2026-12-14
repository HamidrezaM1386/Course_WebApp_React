import LeftSection from "./register-components/LeftSection";
import RightSection from "./register-components/RightSection";

const Register = () => {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden lg:flex-row-reverse">
      {/* left section */}
      <LeftSection />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default Register;
