import { useQuery } from "@tanstack/react-query";
import { getTopBlog } from "../service/BlogTop";

export const useTopBlog = ()=>{
    return useQuery({
        queryKey:['top-blog'],
        queryFn: getTopBlog
    })
}