import axios from "axios";

const api = axios.create({

    timeout: 10000,
    headers:{
        "Content-type": "application/json",
    },
});

export default api;