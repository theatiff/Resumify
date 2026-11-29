import axios from "axios";

<<<<<<< HEAD
// Backend URL. Set VITE_API_URL (e.g. your Render URL) in Cloudflare Pages.
// Locally it falls back to http://localhost:8080.
export const baseURLL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

export const axiosInstance = axios.create({
  baseURL: baseURLL,
  timeout: 2 * 60 * 1000, // free hosting can take ~1 minute to wake up
});

const VISITOR_KEY = "resumify:visitorId";
let memoryVisitorId = null; // used only if localStorage is blocked

const newId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
};

// One anonymous ID per browser, kept in localStorage. It is only used to count daily resumes.
export const getVisitorId = () => {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = newId();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    if (!memoryVisitorId) memoryVisitorId = newId();
    return memoryVisitorId;
  }
};

export const generateResume = async (description) => {
  const response = await axiosInstance.post(
    "/api/v1/resume/generate",
    { userDescription: description },
    { headers: { "X-Visitor-Id": getVisitorId() } }
  );
=======
export const baseURLL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const axiosInstance = axios.create({
  baseURL: baseURLL,
  timeout: 5 * 60 * 1000, // local AI models can be slow
});

export const generateResume = async (description) => {
  const response = await axiosInstance.post("/api/v1/resume/generate", {
    userDescription: description,
  });
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f

  return response.data;
};
