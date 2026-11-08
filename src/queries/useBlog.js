import { useQuery } from "@tanstack/react-query";
import { getNews } from "../service/blog";

export const useBlog = (filters) => {
  return useQuery({
    queryKey: ["blogs", filters],
    queryFn: () => getNews(filters),
    keepPreviousData: true,
  });
};
