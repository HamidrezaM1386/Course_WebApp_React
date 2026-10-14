import axios from "axios";

const api = axios.create({
    baseURL: "https://fe-api.hexorix.net/api-docs/#/",
    timeout: 10000,
    headers:{
        "Content-type": "application/json",
    },
});

export default api;