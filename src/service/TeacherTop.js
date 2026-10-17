import api from "./api";

export const getTopTheacher = async ()=>{
    const response = await api.get("/Home/GetTeachers")
    return response.data
}