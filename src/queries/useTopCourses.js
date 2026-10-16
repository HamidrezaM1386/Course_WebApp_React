import { useQuery } from "@tanstack/react-query";
import { getTopCourse } from "../service/CourseTop";

export const useTopCourses = ()=>{
    return useQuery({
        queryKey:['top-courses'],
        queryFn: getTopCourse
    })
}