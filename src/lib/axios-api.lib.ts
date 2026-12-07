import axios from "axios";

const axiosApi = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URI,
    withCredentials: true,
});

export default axiosApi;