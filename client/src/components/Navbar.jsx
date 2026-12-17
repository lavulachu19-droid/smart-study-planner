
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const linkStyle = {
        color: "white",
        textDecoration: "none",
        border: "1px solid white",
        borderRadius: "8px",
        padding: "8px 18px",
        fontWeight: "600",
        transition: "0.3s"
    };

    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark px-4"
            style={{ background: "#231f4b" }}
        >
            <span className="navbar-brand fw-bold">
                📚 Smart Study Planner
            </span>

            <div className="ms-auto d-flex flex-wrap gap-3 align-items-center">

                <Link style={linkStyle} to="/login">
                    Login
                </Link>

                <Link style={linkStyle} to="/register">
                    Register
                </Link>

                <Link style={linkStyle} to="/dashboard">
                    Dashboard
                </Link>

                <Link style={linkStyle} to="/addsession">
                    Add Session
                </Link>

                <button
                    className="btn btn-outline-light"
                    style={{
                        borderRadius: "8px",
                        padding: "8px 18px",
                        fontWeight: "600"
                    }}
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>
        </nav>
    );
};

export default Navbar;
