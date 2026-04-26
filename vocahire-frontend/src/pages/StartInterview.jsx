import { useState } from "react";
import { startInterview } from "../api/interviewApi";
import { useNavigate } from "react-router-dom";

export default function StartInterview() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Backend Developer"
  });

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email) {
      alert("Please fill all fields");
      return;
    }

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("role", form.role);
    if (resume) fd.append("resume", resume);

    try {
      setLoading(true);
      const res = await startInterview(fd);
      navigate("/admin/interview", { state: res.data });
    } catch (e) {
      alert("Failed to start interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center rounded-xl
      bg-gray-100 text-gray-900 
      dark:bg-slate-900 dark:text-white transition-colors duration-300">

      <div className="w-full max-w-md p-8 rounded-xl shadow-xl
        bg-white dark:bg-slate-800 transition">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Vocahire AI Interview
        </h1>

        <input
          name="name"
          placeholder="Your Name"
          className="w-full p-3 mb-4 rounded 
            bg-gray-100 text-black 
            dark:bg-slate-700 dark:text-white 
            outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded 
            bg-gray-100 text-black 
            dark:bg-slate-700 dark:text-white 
            outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full p-3 mb-4 rounded 
            bg-gray-100 text-black 
            dark:bg-slate-700 dark:text-white 
            outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={handleChange}
        >
          <option>Backend Developer</option>
          <option>Frontend Developer</option>
          <option>Full Stack Developer</option>
          <option>Android Developer</option>
          <option>Data Analyst</option>
        </select>

        <input
          type="file"
          accept=".pdf"
          className="w-full p-2 mb-4 
            text-gray-700 dark:text-white"
          onChange={(e) => setResume(e.target.files[0])}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 rounded font-semibold
            bg-indigo-600 hover:bg-indigo-700 
            text-white transition"
        >
          {loading ? "Starting..." : "Start Interview"}
        </button>
      </div>
    </div>
  );
}