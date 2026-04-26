import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";

export default function LandingPage() {
    const { theme, toggleTheme } = useTheme();

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        window.location.reload();
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition duration-300">

            {/* ================= NAVBAR ================= */}
            <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img
                        src="/images/logo/vocahire-logo.png"
                        className="hidden dark:block h-12"
                        alt="logo"
                    />
                    <img
                        src="/images/logo/vocahire-logo-dark.png"
                        className="block dark:hidden h-10"
                        alt="logo"
                    />
                </Link>

                {/* Right Side */}
                <div className="flex items-center gap-4">

                    {/* Theme Button (from your system) */}
                    <div className="flex items-center gap-2 2xsm:gap-3">
                        <ThemeToggleButton />
                    </div>

                    {/* Auth Buttons */}
                    {isLoggedIn ? (
                        <>
                            <Link to="/admin/dashboard">
                                <button className="px-4 py-2 bg-green-600 text-white rounded-lg">
                                    Dashboard
                                </button>
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                                    Login
                                </button>
                            </Link>

                            <Link to="/signup">
                                <button className="px-4 py-2 border rounded-lg">
                                    Sign Up
                                </button>
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            {/* ================= HERO ================= */}
            <section className="text-center py-20 px-4 max-w-5xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Crack Interviews with AI
                </h1>

                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
                    Practice real interview questions, get AI feedback, and improve faster with VocaHire.
                </p>

                {!isLoggedIn ? (
                    <Link to="/signup">
                        <button className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                            Get Started
                        </button>
                    </Link>
                ) : (
                    <Link to="/admin/dashboard">
                        <button className="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700">
                            Go to Dashboard
                        </button>
                    </Link>
                )}
            </section>

            {/* ================= FEATURES ================= */}
            <section className="py-16 max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-4">

                {[
                    {
                        title: "AI Mock Interviews",
                        desc: "Experience real-time AI interview simulations",
                    },
                    {
                        title: "Smart Feedback",
                        desc: "Get detailed scores, strengths & improvements",
                    },
                    {
                        title: "Performance Tracking",
                        desc: "Track your growth and progress over time",
                    },
                ].map((item, index) => (
                    <div
                        key={index}
                        className="p-6 rounded-2xl shadow-md bg-gray-100 dark:bg-gray-800 hover:scale-105 transition"
                    >
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </div>
                ))}
            </section>

            {/* ================= HOW IT WORKS ================= */}
            <section className="py-20 bg-gray-50 dark:bg-gray-800 text-center px-4">
                <h2 className="text-3xl font-bold mb-10">How It Works</h2>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {[
                        "Sign up & choose interview role",
                        "Start AI-powered mock interview",
                        "Get feedback & improve skills",
                    ].map((step, i) => (
                        <div key={i} className="p-6">
                            <div className="text-4xl font-bold text-blue-600 mb-3">
                                {i + 1}
                            </div>
                            <p>{step}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= CTA ================= */}
            <section className="text-center py-20">
                <h2 className="text-3xl font-bold mb-4">
                    Ready to Ace Your Interviews?
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Join thousands of candidates improving daily with VocaHire.
                </p>

                {!isLoggedIn ? (
                    <Link to="/signup">
                        <button className="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700">
                            Start Now
                        </button>
                    </Link>
                ) : (
                    <Link to="/admin/dashboard">
                        <button className="px-8 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700">
                            Go to Dashboard
                        </button>
                    </Link>
                )}
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-700">
                <p>© 2026 VocaHire. All rights reserved.</p>
            </footer>
        </div>
    );
}