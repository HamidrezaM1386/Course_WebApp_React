import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../service/Course";

export const useCourses = ({ pageIndex = 1, pageSize = 9, search = "", categoryId = null } = {}) => {
    return useQuery({
        queryKey: ["courses", pageIndex, pageSize, search, categoryId],
        queryFn: ()=> getCourses({ pageIndex, pageSize, search, categoryId }),
        keepPreviousData: true,
    })
}