import { createContext, useCallback, useContext, useState } from "react";
import {
  useCoursesWithPagination,
  useTechnologies,
  useTeachers,
} from "../queries/useCourses";

const CourseContext = createContext(null);

export const CourseProvider = ({ children }) => {
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [filters, setFilters] = useState({
    PageNumber: 1,
    RowsOfPage: 9,
    Query: undefined,
    SortingCol: undefined,
    SortType: undefined,
    CostDown: undefined,
    CostUp: undefined,
    ListTech: undefined,
    TeacherId: undefined,
  });

  const {
    data: coursesData,
    isLoading: isCoursesLoading,
    isError: isCoursesError,
    error: coursesError,
  } = useCoursesWithPagination(filters);

  const { data: technologies } = useTechnologies();
  const { data: teachers } = useTeachers();

  const updateFilter = useCallback((keyOrUpdates, value) => {
    const updates =
      typeof keyOrUpdates === "string"
        ? { [keyOrUpdates]: value }
        : keyOrUpdates;

    setFilters((prev) => {
      const cleanedUpdates = Object.fromEntries(
        Object.entries(updates).map(([key, filterValue]) => [
          key,
          filterValue === "" || filterValue === null ? undefined : filterValue,
        ]),
      );

      return {
        ...prev,
        ...cleanedUpdates,
        PageNumber: Object.hasOwn(cleanedUpdates, "PageNumber")
          ? cleanedUpdates.PageNumber
          : 1,
      };
    });
  }, []);

  const resetFilters = () => {
    setFilters({
      PageNumber: 1,
      RowsOfPage: 9,
      Query: undefined,
      SortingCol: undefined,
      SortType: undefined,
      CostDown: undefined,
      CostUp: undefined,
      ListTech: undefined,
      TeacherId: undefined,
    });
  };

  return (
    <CourseContext.Provider
      value={{
        coursesData,
        isCoursesLoading,
        isCoursesError,
        coursesError,
        technologies,
        teachers,
        filters,
        updateFilter,
        resetFilters,
        searchText,
        setSearchText,
        sortBy,
        setSortBy,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourseContext = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error("useCourseContext must be used within a CourseProvider");
  }
  return context;
};
