import { CourseProvider } from "../../context/ContextCourse";
import CourseFillter from "../../components/course/CourseFillter";
import HeroSection from "../../components/course/HeroSection";
import MainCourseComponents from "../../components/course/MainCourseComponents";

const Course = () => {
  return (
    <CourseProvider>
      <div className="mb-5 min-h-350 w-full">
        <HeroSection />

        <div className="relative flex w-full flex-col items-stretch gap-5 px-3 sm:px-4 lg:flex-row lg:items-start lg:justify-center lg:gap-6">
          <CourseFillter />
          <MainCourseComponents />
        </div>
      </div>
    </CourseProvider>
  );
};

export default Course;
