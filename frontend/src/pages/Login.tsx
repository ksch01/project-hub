import {useEffect, useState} from "react";
import {Link, Navigate, useNavigate} from "react-router";
import Nav from "../components/Nav";
import FormInput from "../components/FormInput.tsx"
import { useAuth } from "../context/AuthContext";

function Login() {
    const {
        login,
        signup,
        isAuthenticated,
        isLoading: isAuthLoading
    } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthLoading && isAuthenticated) {
            navigate("/app", {replace: true})
        }
    })

    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (isRegister && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setIsLoading(true);

        try {
            if (isRegister) {
                await signup(email, username, password)
            } else {
                await login(email, password);
            }

            navigate("/app", { replace: true });
        } catch (e) {
            console.log(e)
            setError(
                isRegister
                    ? "Registration failed."
                    : "Invalid email or password."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const toggleMode = () => {
        setIsRegister(!isRegister);
        setError("");
        setPassword("");
        setConfirmPassword("");
    };

    return (
        <div className="min-h-screen bg-background">

            {/* Navigation */}
            <Nav links={[
                {href: "/#features", title: "Features"},
                {href: "/#about", title: "About"},
                {href: "/#tech", title: "Tech Stack"}
            ]} />

            <main className="flex items-center justify-center px-4 py-16">
                <div className="w-full max-w-md">

                    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">

                        <div className="mb-8 text-center">
                            <h1 className="text-2xl font-bold tracking-tight">
                                {isRegister ? "Create your account" : "Welcome back"}
                            </h1>

                            <p className="mt-2 text-sm text-muted-foreground">
                                {isRegister
                                    ? "Get started with Project Hub."
                                    : "Sign in to your account to continue."
                                }
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">


                            {/* Email */}
                            <FormInput
                                id="email"
                                label="Email address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                            />

                            {/* Username */}
                            {isRegister && (
                                <FormInput
                                    id="username"
                                    label="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter your username"
                                    autoComplete="username"
                                    required
                                />
                            )}

                            {/* Password */}
                            <FormInput
                                id="password"
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete={isRegister ? "new-password" : "current-password"}
                                required
                                showPasswordToggle
                            />

                            {/* Confirm Password */}
                            {isRegister && (
                                <FormInput
                                    id="confirmPassword"
                                    label="Confirm password"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    required
                                    showPasswordToggle
                                />
                            )}

                            {/* Error */}
                            {error && (
                                <div
                                    role="alert"
                                    className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                                >
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isLoading
                                    ? "Please wait..."
                                    : isRegister
                                        ? "Create account"
                                        : "Sign in"
                                }
                            </button>
                        </form>

                        {/* Toggle Login / Register */}
                        <div className="mt-8 text-center text-sm text-muted-foreground">
                            {isRegister
                                ? "Already have an account? "
                                : "Don't have an account? "
                            }

                            <button
                                type="button"
                                onClick={toggleMode}
                                className="font-semibold text-primary hover:underline"
                            >
                                {isRegister ? "Sign in" : "Create account"}
                            </button>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-xs text-muted-foreground">
                        © {new Date().getFullYear()} ProjectHub. All rights reserved.
                    </p>
                </div>
            </main>
        </div>
    );
}

export default Login