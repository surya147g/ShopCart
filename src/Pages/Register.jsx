
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

     const navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
        confirmpassword: ""
    });

    function handleChange(e) {
        setUser({
            ...user,
            // To fetch the values given by user from the input box
            [e.target.name]: e.target.value
        });
    }

    function RegisterNew() {

        if (
            !user.username ||
            !user.email ||
            !user.password ||
            !user.confirmpassword
        ) {
            alert("All fields are Required");
            return;
        }

        else if (user.password !== user.confirmpassword) {
            alert("Password didn't match");
            return;
        }

        /*
          Registration user input into local storage
          JSON.stringify() converts the object into a String
        */
        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful");
        navigate("/login");
    }

    return (
        <div className="container">

            <div
                className="card shadow mx-auto mt-5 p-5"
                style={{ maxWidth: "500px" }}
            >

                <h3 className="text-danger text-center">
                    Registration
                </h3>

                <input
                    className="form-control mt-3"
                    placeholder="Username"
                    name="username"
                    value={user.username}
                    onChange={handleChange}
                />

                <input
                    className="form-control mt-3"
                    placeholder="Email"
                    type="email"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                />

                <input
                    className="form-control mt-3"
                    placeholder="Password"
                    type="password"
                    name="password"
                    value={user.password}
                    onChange={handleChange}
                />

                <input
                    className="form-control mt-3"
                    placeholder="Confirm Password"
                    type="password"
                    name="confirmpassword"
                    value={user.confirmpassword}
                    onChange={handleChange}
                />

                <button className="btn btn-warning mt-3" onClick={RegisterNew}> Register </button>

                <p className="text-center mt-3">
                    Already a Registered User?{" "}
                    <a
                        href="/login"
                        className="text-decoration-none"
                    >
                        Login
                    </a>
                </p>

            </div>

        </div>
    );
}

export default Register;
