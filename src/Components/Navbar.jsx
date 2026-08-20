import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../Pages/ThemeProvider";

function Navbar({ cartCount }) {
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const { dark, setDark } = useContext(ThemeContext);

    function logout() {
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    }

    return (
        <nav
            className="navbar navbar-expand-lg"
            style={{
                background: "#111827",
                padding: "14px 25px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            }}
        >
            <div className="container-fluid">

                {/* Logo */}
                <Link
                    to="/"
                    className="navbar-brand"
                    style={{
                        color: "#ffc107",
                        fontSize: "24px",
                        fontWeight: "800",
                        letterSpacing: "1px",
                    }}
                >
                    ShopCart
                   
                </Link>

                {/* Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                    style={{
                        background: "#ffc107",
                        border: "none",
                        padding: "7px 10px",
                    }}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse justify-content-end"
                    id="navbarNav"
                >
                    <div className="navbar-nav align-items-center gap-lg-2">

                        {/* Home */}
                        <Link
                            to="/"
                            className="nav-link"
                            style={{
                                color: "#fff",
                                fontWeight: "600",
                                padding: "8px 15px",
                            }}
                        >
                            Home
                        </Link>

                        {isLoggedIn ? (
                            <>
                                {/* Products */}
                                <Link
                                    to="/products"
                                    className="nav-link"
                                    style={{
                                        color: "#fff",
                                        fontWeight: "600",
                                        padding: "8px 15px",
                                    }}
                                >
                                    Products
                                </Link>

                                {/* Cart */}
                                <Link
                                    to="/cart"
                                    className="nav-link"
                                    style={{
                                        color: "#fff",
                                        fontWeight: "600",
                                        padding: "8px 15px",
                                    }}
                                >
                                    🛒 Cart
                                    <span
                                        style={{
                                            background: "#ffc107",
                                            color: "#111",
                                            borderRadius: "20px",
                                            padding: "3px 8px",
                                            marginLeft: "5px",
                                            fontSize: "12px",
                                            fontWeight: "800",
                                        }}
                                    >
                                        {cartCount}
                                    </span>
                                </Link>

                                {/* Logout */}
                                <button
                                    onClick={logout}
                                    style={{
                                        background: "#dc3545",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "8px 18px",
                                        margin: "5px 8px",
                                        fontWeight: "700",
                                        cursor: "pointer",
                                    }}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                {/* Login */}
                                <Link
                                    to="/login"
                                    className="nav-link"
                                    style={{
                                        color: "#fff",
                                        fontWeight: "600",
                                        padding: "8px 15px",
                                    }}
                                >
                                    Login
                                </Link>

                                {/* Register */}
                                <Link
                                    to="/register"
                                    className="nav-link"
                                    style={{
                                        color: "#fff",
                                        fontWeight: "600",
                                        padding: "8px 15px",
                                    }}
                                >
                                    Register
                                </Link>
                            </>
                        )}

                        {/* Dark / Light */}
                        <button
                            onClick={() => setDark(!dark)}
                            style={{
                                background: dark ? "#f8f9fa" : "#ffc107",
                                color: "#111",
                                border: "none",
                                borderRadius: "20px",
                                padding: "8px 16px",
                                fontWeight: "700",
                                cursor: "pointer",
                                marginLeft: "5px",
                            }}
                        >
                            {dark ? "☀️ Light" : "🌙 Dark"}
                        </button>

                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;