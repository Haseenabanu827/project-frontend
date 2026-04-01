import React, { useState, useContext } from "react";
import { AuthContext } from '../context/auth-context';
import { useHttpClient } from '../hooks/http-hook';
import { BASE_API_URL } from '../api/api';
import { useNavigate } from "react-router-dom"; // ✅ v6 replacement for useHistory

function Login() {
    const auth = useContext(AuthContext);
    const { sendRequest } = useHttpClient();
    const navigate = useNavigate(); // ✅ useNavigate instead of useHistory

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const postData = async (e) => {
        e.preventDefault();
        setErrorMsg(""); // clear previous error

        try {
            const responseData = await sendRequest(
                `${BASE_API_URL}/login`,
                'POST',
                JSON.stringify({ email, password }),
                { 'Content-Type': 'application/json' }
            );

            if (responseData.userId) {
                auth.login(responseData.userId, responseData.token);
                navigate("/"); // ✅ navigate instead of history.push
            } else {
                setErrorMsg("Invalid Email or Password");
            }
        } catch (err) {
            console.error(err);
            setErrorMsg("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col" />
                <div className="col-md-4 card p-4">
                    <h2 className="text-primary text-center mb-3">Login</h2>
                    <form onSubmit={postData}>
                        <div className="mb-3">
                            <label htmlFor="inputEmail4" className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                id="inputEmail4"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="inputPassword" className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                id="inputPassword"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        {errorMsg && (
                            <div className="text-center text-danger mb-2">{errorMsg}</div>
                        )}
                        <div className="text-center mb-3">
                            <button type="submit" className="btn btn-primary w-100">Login</button>
                        </div>
                        <div className="text-center mb-1">
                            <a className="text-danger" href="/reset-password">Forgot Password?</a>
                        </div>
                        <div className="text-center">
                            <a href="/signup">Don't have an account? Register</a>
                        </div>
                    </form>
                </div>
                <div className="col" />
            </div>
        </div>
    );
}

export default Login;
