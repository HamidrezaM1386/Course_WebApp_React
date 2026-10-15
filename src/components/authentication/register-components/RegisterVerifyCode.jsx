import React from "react";
import LeftSection from "./LeftSection";
import RightSection from "./register-verify-code-components/RightSection";

const RegisterVerifyCode = () => {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden lg:flex-row-reverse">
      {/* left section */}
      <LeftSection />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default RegisterVerifyCode;
