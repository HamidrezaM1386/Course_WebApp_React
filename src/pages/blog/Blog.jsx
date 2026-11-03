import { BlogProvider } from "../../context/ContextBlog";
import HeroSection from "../../components/blog/HeroSection";
import MainBlogComponents from "../../components/blog/MainBlogComponents";
import BlogFillter from "../../components/blog/BlogFillter";

const Course = () => {
  return (
    <BlogProvider>
      <div className="mb-5 min-h-350 w-full">
        <HeroSection />

        <div className="relative flex w-full flex-col items-stretch gap-5 px-3 sm:px-4 lg:flex-row lg:items-start lg:justify-center lg:gap-6">
          <BlogFillter />
          <MainBlogComponents />
        </div>
      </div>
    </BlogProvider>
  );
};

export default Course;
