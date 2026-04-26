import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api/interview"
});

export const startInterview = (formData) =>
    API.post("/start", formData);

export const submitAnswer = (data) =>
    API.post("/submit-answer", data);

export const endInterview = (data) =>
    API.post("/end", data);

export const getSummary = (sessionId) =>
    API.get(`/summary?sessionId=${sessionId}`);
