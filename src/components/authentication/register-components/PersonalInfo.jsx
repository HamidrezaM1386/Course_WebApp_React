import LeftSection from "./LeftSection";
import RightSection from "./personal-info-components/RightSection";

const PersonalInfo = () => {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden lg:flex-row-reverse">
      {/* left section */}
      <LeftSection />
      {/* right section */}
      <RightSection />
    </main>
  );
};

export default PersonalInfo;
