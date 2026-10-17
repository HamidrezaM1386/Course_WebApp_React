import BlogSlider from "../../components/landing/BlogSlider";
import CourseSlider from "../../components/landing/CourseSlider";
import Section from "../../components/landing/Section";
import Theacheers from "../../components/landing/Theacheers";
import Hero from "./Hero";
import MiniInformation from "./MiniInformation";
const Landing = () => {
  return (
    <div className="w-full">
      <section>
        <Hero />
      </section>
      <section className="mt-80">
        <MiniInformation />
      </section>
      <Section num="3" />
      <Section num="4" />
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
  );
};

export default Landing;
