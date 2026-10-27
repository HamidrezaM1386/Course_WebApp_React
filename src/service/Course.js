import api from "./api";

export const getTechnologies = async () => {
  const reponse = await api.get("/Home/GetTechnologies");
  return reponse.data;
};

export const getTeachers = async () => {
  const reponse = await api.get("/Home/GetTeachers");
  return reponse.data;
};

export const getCoursesWithPagination = async (params = {}) => {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  );

  if (Array.isArray(cleanParams.ListTech)) {
    cleanParams.ListTech = cleanParams.ListTech.join(",");
  }

  const response = await api.get("/Home/GetCoursesWithPagination", {
    params: {
      PageNumber: 1,
      RowsOfPage: 9,
      ...cleanParams,
    },
  });

  return response.data;
};
