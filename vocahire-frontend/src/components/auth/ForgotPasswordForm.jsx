import { useState } from "react";
import { Link } from "react-router";
import { ChevronLeftIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Button from "../ui/button/Button";
import { forgotPassword } from "../../api/authApi.js";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await forgotPassword(email);

            // redirect to login with message
            navigate("/login", {
                state: {
                    message: "Reset link sent to your email!"
                }
            });

        } catch (error) {
            toast.error(
                error?.response?.data?.message || "Something went wrong!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col flex-1">
            {/* Back */}
            <div className="w-full max-w-md pt-10 mx-auto">
                <Link
                    to="/login"
                    className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
                >
                    <ChevronLeftIcon className="size-5" />
                    Back to Sign In
                </Link>
            </div>

            {/* Form */}
            <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
                <div>
                    <div className="mb-5 sm:mb-8">
                        <h1 className="mb-2 font-semibold text-gray-800 text-title-sm sm:text-title-md">
                            Forgot Password
                        </h1>
                        <p className="text-sm text-gray-500">
                            Enter your email and we will send you a reset link.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">

                            {/* Email */}
                            <div>
                                <Label>
                                    Email <span className="text-error-500">*</span>
                                </Label>
                                <Input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            {/* Button */}
                            <div>
                                <Button
                                    type="submit"
                                    className="w-full"
                                    size="sm"
                                    disabled={loading}
                                >
                                    {loading ? "Sending..." : "Send Reset Link"}
                                </Button>
                            </div>

                        </div>
                    </form>

                    {/* Footer */}
                    <div className="mt-5 text-sm text-center">
                        Remember your password?{" "}
                        <Link to="/login" className="text-brand-500">
                            Sign In
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}