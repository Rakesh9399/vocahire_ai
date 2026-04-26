import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function Summary() {
    const { state } = useLocation();
    const sessionId = state.sessionId;

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_API_BASE_URL}/api/interview/summary?sessionId=${sessionId}`)
            .then((res) => {
                setData(res.data);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="min-h-[75vh] flex items-center justify-center
                bg-gray-100 text-gray-900
                dark:bg-slate-900 dark:text-white transition-colors duration-300">
                Loading summary...
            </div>
        );
    }

    return (
        <div className="min-h-[75vh] p-6 rounded-xl
            bg-gray-100 text-gray-900
            dark:bg-slate-900 dark:text-white transition-colors duration-300">

            <div className="max-w-4xl mx-auto p-8 rounded-xl shadow
                bg-white dark:bg-slate-800 transition">

                <h1 className="text-3xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">
                    Interview Summary
                </h1>

                <p className="text-xl mb-4">
                    Final Score: 
                    <span className="text-green-600 dark:text-green-400 ml-2">
                        {data.finalScore}
                    </span>
                </p>

                <h2 className="text-lg font-semibold mt-6 mb-2 text-green-600 dark:text-green-400">
                    Strengths
                </h2>
                <ul className="list-disc ml-6">
                    {data.strengths.map((s, i) => (
                        <li key={i}>{s}</li>
                    ))}
                </ul>

                <h2 className="text-lg font-semibold mt-6 mb-2 text-red-600 dark:text-red-400">
                    Weaknesses
                </h2>
                <ul className="list-disc ml-6">
                    {data.weaknesses.map((w, i) => (
                        <li key={i}>{w}</li>
                    ))}
                </ul>

                <h2 className="text-lg font-semibold mt-6 mb-2 text-indigo-600 dark:text-indigo-400">
                    Recommendation
                </h2>
                <p className="p-4 rounded
                    bg-gray-100 text-gray-800
                    dark:bg-slate-700 dark:text-gray-200">
                    {data.recommendation}
                </p>

                <h2 className="text-lg font-semibold mt-8 mb-2">
                    Questions & Answers
                </h2>

                {data.questions.map((q, i) => (
                    <div key={i} className="p-4 rounded mb-3
                        bg-gray-100 text-gray-900
                        dark:bg-slate-700 dark:text-white transition">

                        <p className="font-semibold">
                            Q{i + 1}. {q.question}
                        </p>

                        <p className="mt-2 text-gray-700 dark:text-slate-300">
                            {q.answer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}