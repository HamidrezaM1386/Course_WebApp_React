import Section from "./Section";
import BlogSlider from "../../components/landing/BlogSlider";
import CourseSlider from "../../components/landing/CourseSlider";
import Theacheers from "../../components/landing/Theacheers";
import Hero from "./Hero";
import MiniInformation from "./MiniInformation";
import Services from "./Services";
import Objectives from "./Objectives";
const Landing = () => {
  return (
    <>
      <div className="w-full">
        <Section>
          <Hero />
        </Section>
        <Section className="mt-80">
          <MiniInformation />
        </Section>
        <Section>
          <Services />
        </Section>
        <Section>
          <Objectives />
        </Section>
        <Section>
          <CourseSlider />
        </Section>
        <Section>
          <BlogSlider />
        </Section>
        <Section>
          <Theacheers />
        </Section>
      </div>
    </>
  );
};

export default Landing;
