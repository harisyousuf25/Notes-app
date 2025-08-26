import axios from "axios";
import { ACCESS_TOKEN } from "./constants";

const api = axios.create({
  //creates reusables axios object
  //baseURL : "http://127.0.0.1:8000/api/notes/",
  baseURL: import.meta.env.VITE_API_URL, //baseURL is the prefixurl for all our api calls
  withCredentials: true,
});

api.interceptors.request.use(
  //interceptor is a function that runs before every request the axios object sends out
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Authorization header added if theres a token
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
