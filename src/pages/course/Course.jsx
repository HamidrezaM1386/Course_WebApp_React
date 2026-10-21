import { useState } from "react";
import { useCourses } from "../../queries/useCourses";
import CourseFillter from "../../components/course/CourseFillter";
import HeroSection from "../../components/course/HeroSection";
import MainCourseComponents from "../../components/course/MainCourseComponents";

const Course = () => {
  const [pageIndex, setPageIndex] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(null);

  const { data, isLoading, isError, error } = useCourses({
    pageIndex,
    pageSize: 9,
    search,
    categoryId,
  });

  const courseList = data?.courseFilterDtos ?? [];
  const totalCount = data?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / 9);

  console.log("courses response:", data);

  return (
    <>
      <div className="w-full mb-5">
        <HeroSection setSearch={setSearch} search={search} />

        <div className="w-full flex items-start justify-center flex-row relative px-4 gap-6">
          <CourseFillter 
            setCategoryId={setCategoryId}
            setPageIndex={setPageIndex} 
          />

          <MainCourseComponents
            courses={courseList}
            isLoading={isLoading}
            isError={isError}
            error={error}
            pageIndex={pageIndex}
            onPageChange={setPageIndex}
            totalPages={totalPages}
          />
        </div>
      </div>
    </>
  );
};

export default Course;
