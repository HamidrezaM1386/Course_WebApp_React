import api from "./api";

export const getTopBlog = async ()=>{
    const response = await api.get("/News")
    return response.data
}