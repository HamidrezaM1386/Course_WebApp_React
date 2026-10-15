import api from "./api";

export const getTopCourse = async ()=>{
    const response = await api.get("/Home/GetCoursesTop")
    return response.data
}