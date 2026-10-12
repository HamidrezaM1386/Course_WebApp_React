import Section from "../../components/landing/Section";
import Hero from "./Hero";
import MiniInformation from "./MiniInformation";
const Landing = () => {
  return (
    <div className="w-full border-2 border-red-500">
      <Section num="">
        <Hero />
      </Section>
      <Section num="">
        <MiniInformation />
      </Section>
      <Section num="3" />
      <Section num="4" />
      <Section num="5" />
      <Section num="6" />
      <Section num="7" />
    </div>
  );
};

export default Landing;
