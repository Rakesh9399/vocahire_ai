import axios from "axios";

export const uploadMedia = (file, sessionId, mediaType) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("sessionId", sessionId);
    formData.append("mediaType", mediaType);

    return axios.post(
        "http://localhost:8080/api/interview/upload-media",
        formData
    );
};
