import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useBlog } from "../queries/useBlog";
import { useTechnologies, useTeachers } from "../queries/useCourses";

const BlogContext = createContext(null);

export const BlogProvider = ({ children }) => {
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("");
  const { data: technologies } = useTechnologies();

  const { data: teachers } = useTeachers();

  const [filters, setFilters] = useState({
    PageNumber: 1,
    RowsOfPage: 9,
    Query: undefined,
    SortingCol: undefined,
    SortType: undefined,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateRowsPerPage = () => {
      const rowsPerPage = mediaQuery.matches ? 4 : 9;

      setFilters((previousFilters) => {
        if (previousFilters.RowsOfPage === rowsPerPage) {
          return previousFilters;
        }

        return {
          ...previousFilters,
          RowsOfPage: rowsPerPage,
          PageNumber: 1,
        };
      });
    };

    updateRowsPerPage();
    mediaQuery.addEventListener("change", updateRowsPerPage);

    return () => {
      mediaQuery.removeEventListener("change", updateRowsPerPage);
    };
  }, []);

  const {
    data: blogData,
    isLoading: isBlogLoading,
    isError: isBlogError,
    error: blogError,
  } = useBlog(filters);

  const updateFilter = useCallback((keyOrUpdates, value) => {
    const updates =
      typeof keyOrUpdates === "string"
        ? { [keyOrUpdates]: value }
        : keyOrUpdates;

    setFilters((previousFilters) => {
      const cleanedUpdates = Object.fromEntries(
        Object.entries(updates).map(([key, filterValue]) => [
          key,
          filterValue === "" || filterValue === null ? undefined : filterValue,
        ]),
      );

      return {
        ...previousFilters,
        ...cleanedUpdates,
        PageNumber: Object.hasOwn(cleanedUpdates, "PageNumber")
          ? cleanedUpdates.PageNumber
          : 1,
      };
    });
  }, []);

  const resetFilters = () => {
    setFilters((previousFilters) => ({
      PageNumber: 1,
      RowsOfPage: previousFilters.RowsOfPage,
      Query: undefined,
      SortingCol: undefined,
      SortType: undefined,
    }));
  };

  return (
    <BlogContext.Provider
      value={{
        blogData,
        isBlogLoading,
        isBlogError,
        blogError,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        searchText,
        setSearchText,
        sortBy,
        setSortBy,
        technologies,
        teachers,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export const useBlogContext = () => {
  const context = useContext(BlogContext);

  if (!context) {
    throw new Error("useBlogContext must be used within a BlogProvider");
  }

  return context;
};
