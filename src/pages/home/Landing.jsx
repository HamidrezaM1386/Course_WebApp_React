import CourseSlider from "../../components/landing/CourseSlider";
import Section from "../../components/landing/Section";
import Hero from "./Hero";
const Landing = () => {
  return (
    <div className="w-full border-2 border-red-500">
      <Section>
        <Hero />
      </Section>
      <Section num="2" />
      <Section num="3" />
      <Section num="4" />
      <Section>
        <CourseSlider />
      </Section>
      <Section num="6" />
      <Section num="7" />
    </div>
  );
};

export default Landing;
