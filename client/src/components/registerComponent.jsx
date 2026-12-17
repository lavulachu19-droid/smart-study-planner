
import { useState } from "react";

export const RegisterComponent = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("Registration successful! Please login.");
                setName("");
                setEmail("");
                setPassword("");
            } else {
                setMessage(data.message || "Registration failed");
            }
        } catch (error) {
            setMessage("Server connection failed. Check backend.");
        }
    };

    return (
        <section className="container mt-5">
            <div className="card p-4 mx-auto" style={{ maxWidth: "450px" }}>
                <h2 className="text-center mb-4">Student Registration</h2>

                <form onSubmit={handleRegister}>
                    <label className="form-label">Name</label>
                    <input
                        className="form-control mb-3"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label className="form-label">Email</label>
                    <input
                        className="form-control mb-3"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label className="form-label">Password</label>
                    <input
                        className="form-control mb-3"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button className="btn btn-primary w-100" type="submit">
                        Register
                    </button>
                </form>

                {message && <p className="mt-3 text-center">{message}</p>}
            </div>
        </section>
    );
};
