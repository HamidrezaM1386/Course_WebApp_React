import api from "./api";

export const getCourses = async ({
  pageIndex = 1,
  pageSize = 9,
  search = "",
  categoryId = null,
} = {}) => {
  const params = { pageIndex, pageSize };
  if (search) {
    params.search = search;
  }
  if (categoryId) {
    params.categoryId = categoryId;
  }

  const response = await api.get("/Home/GetCoursesWithPagination", {params});
  return response.data
};
