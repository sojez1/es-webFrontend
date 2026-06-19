import axios from "axios";

// axios pour les requetes devant etre soumise avec token jwt
export const privateAxios = axios.create({
    baseURL: import.meta.env.VITE_EASYSCHOOL_BASE_URL,
});

// axios pour les requetes sans token jwt
export const publicAxios = axios.create({
    baseURL: import.meta.env.VITE_EASYSCHOOL_BASE_URL,
});

// add token to axios request if token available
privateAxios.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("accessToken");
        if(token){
            config.headers.Authorization=`Bearer ${token}`;
        }
        return config;
    }
);





