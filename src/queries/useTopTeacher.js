import { useQuery } from "@tanstack/react-query";
import { getTopTheacher } from "../service/TeacherTop";

export const useTopTeacher = () => {
  return useQuery({
    queryKey: ['top-teachers'],
    queryFn: getTopTheacher
  })
}