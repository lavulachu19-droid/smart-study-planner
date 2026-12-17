
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const LoginComponent = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                setMessage("Login successful!");
                navigate("/dashboard");
            } else {
                setMessage(data.message || "Login failed");
            }
        } catch (error) {
            setMessage("Server connection failed");
        }
    };

    return (
        <section className="container mt-5">
            <div className="card p-4 mx-auto" style={{ maxWidth: "450px" }}>
                <h2 className="text-center mb-4">Student Login</h2>

                <form onSubmit={handleLogin}>
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control mb-3"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control mb-3"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="btn btn-primary w-100">
                        Login
                    </button>
                </form>

                {message && <p className="text-center mt-3">{message}</p>}

                <p className="text-center mt-3">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </div>
        </section>
    );
};
