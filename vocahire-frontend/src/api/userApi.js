import axios from "axios";

const API = axios.create({
    //   baseURL: "http://localhost:8080/api",
    baseURL: import.meta.env.VITE_API_BASE_URL + '/api',
});

// Update Profile API
export const updateProfile = async (formData) => {
    return API.put("/user/update-profile", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    });
};