import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteFavoriteCourse, getMyFavoriteCourses } from "../service/myFavoritCourse";

const getCourses = (data) => {
  const favorites = Array.isArray(data) ? data : data?.favoriteCourseDto;

  if (!Array.isArray(favorites)) {
    throw new Error("ساختار پاسخ علاقه‌مندی‌ها مشخص نیست؛ پاسخ API باید بررسی شود.");
  }

  return favorites.map((favorite) => ({
    ...favorite,
    ...favorite.course,
    favoriteId: favorite.favoriteId ?? favorite.id,
    courseId: favorite.course?.courseId ?? favorite.courseId,
  }));
};

export const useDeleteFavoriteCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFavoriteCourse,
    retry: false,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["myFavoriteCourses"] }),
  });
};

export const useMyFavoriteCourses = () => {
  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(token && token !== "undefined" && token !== "null");

  const query = useQuery({
    queryKey: ["myFavoriteCourses", token],
    queryFn: getMyFavoriteCourses,
    select: getCourses,
    enabled: isLoggedIn,
    retry: false,
    staleTime: 0,
  });

  return { ...query, isLoggedIn };
};
