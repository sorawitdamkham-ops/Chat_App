//axios เป็น HTTP client library สำหรับทำ request ไปยัง API (GET, POST, PUT, DELETE)
import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "http://localhost:5001/api",
    withCredentials: true,
})