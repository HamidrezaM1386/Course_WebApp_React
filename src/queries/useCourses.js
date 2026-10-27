import { useQuery } from "@tanstack/react-query";
import { 
  getTechnologies, 
  getTeachers, 
  getCoursesWithPagination 
} from "../service/Course";

// get Category
export const useTechnologies = () => {
  return useQuery({
    queryKey: ["technologies"],
    queryFn: getTechnologies,
    staleTime: 1000 * 60 * 15,
  });
};

// get thecher
export const useTeachers = () => {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    staleTime: 1000 * 60 * 15,
  });
};

// get fillter feture
export const useCoursesWithPagination = (filters) => {
  return useQuery({
    queryKey: ["courses", filters],
    queryFn: () => getCoursesWithPagination(filters),
    keepPreviousData: true,
  });
};
