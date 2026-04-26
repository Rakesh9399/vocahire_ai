import axios from "axios";

export const transcribeAudio = (audioBlob) => {
    const formData = new FormData();
    formData.append("audio", audioBlob);

    return axios.post("http://localhost:8080/api/speech/transcribe", formData);
};
