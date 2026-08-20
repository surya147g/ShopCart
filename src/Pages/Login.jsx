import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [login, setLogin] = useState({
        email: "",
        password: ""
    });

    function handleChange(e) {
        setLogin({
            ...login,
            [e.target.name]: e.target.value
        });
    }

    function handleLogin() {

        if (!login.email || !login.password) {
            alert("All fields are required");
            return;
        }

        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("No registered user found");
            return;
        }

        if (
            user.email === login.email &&
            user.password === login.password
        ) {

            localStorage.setItem("isLoggedIn", "true");

            alert("Login Successful");

            navigate("/products");

        } else {

            alert("Login Failed: Invalid credentials");

        }
    }

    return (
        <div className="container">

            <div
                className="card shadow mx-auto mt-5 p-5"
                style={{ maxWidth: "500px" }}
            >

                <h3 className="text-danger text-center">
                    Login
                </h3>

                <input
                    className="form-control mt-3"
                    placeholder="Email"
                    type="email"
                    name="email"
                    value={login.email}
                    onChange={handleChange}
                />

                <input
                    className="form-control mt-3"
                    placeholder="Password"
                    type="password"
                    name="password"
                    value={login.password}
                    onChange={handleChange}
                />

                <button
                    className="btn btn-warning mt-3"
                    onClick={handleLogin}
>
                    Login
                </button>

                <p className="text-center mt-3">
                    You are not Registered?

                    <a
                        href="/register"
                        className="text-decoration-none"
                    >
                        Register
                    </a>
                </p>

            </div>

        </div>
    );
}

export default Login;