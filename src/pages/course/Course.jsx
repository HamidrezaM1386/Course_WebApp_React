import { CourseProvider } from "../../context/ContextCourse";
import CourseFillter from "../../components/course/CourseFillter";
import HeroSection from "../../components/course/HeroSection";
import MainCourseComponents from "../../components/course/MainCourseComponents";

const Course = () => {
  return (
    <>
      <CourseProvider>
        <div className="w-full min-h-350 mb-5">
          <HeroSection />

          <div className="w-full flex items-start justify-center flex-row relative px-4 gap-6">
            <CourseFillter />
            <MainCourseComponents />
          </div>
        </div>
      </CourseProvider>
    </>
  );
};

export default Course;
