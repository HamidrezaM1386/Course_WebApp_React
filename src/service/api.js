import axios from "axios";

const api = axios.create({
    // baseURL: "https://fe-api.hexorix.net/",
    baseURL: "http://87.107.2.216:3001/",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;
