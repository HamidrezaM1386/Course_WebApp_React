import CourseCard from "./CourseCard";
import TopMainCourse from "./TopMainCourse";

const MainCourseComponents = ({
//   courses,
//   isLoading,
//   isError,
//   error,
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <>
      <div className="w-full h-274 outline mr-85 flex items-center flex-col">
        <TopMainCourse
          search={search}
          setSearch={setSearch}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <CourseCard/>

      </div>
    </>
  );
};

export default MainCourseComponents;
