import React, { useState, useContext } from "react";
import { AuthContext } from '../context/auth-context';
import { BASE_API_URL } from '../api/api';
import { useNavigate, useParams } from "react-router-dom"; // ✅ useNavigate instead of useHistory
import { useHttpClient } from '../hooks/http-hook';

function NewPassword() {
    const auth = useContext(AuthContext);
    const { sendRequest } = useHttpClient();
    const { token } = useParams();

    const navigate = useNavigate(); // ✅ v6 navigation
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const postdata = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setErrorMsg("Passwords do not match");
            return;
        }

        try {
            const responseData = await sendRequest(
                BASE_API_URL + '/new-password',
                'POST',
                JSON.stringify({ password, token }),
                { 'Content-Type': 'application/json' }
            );

            if (responseData) {
                auth.login(responseData.userId, responseData.token);
                navigate('/login'); // ✅ redirect to login page
            }
        } catch (err) {
            setErrorMsg("Something went wrong. Please try again.");
        }
    };

    return (
        <div>
            {/* Required meta tags */}
            <meta charSet="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
            {/* Bootstrap CSS */}
            <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css" integrity="sha384-Vkoo8x4CGsO3+Hhxv8T/Q5PaXtkKtu6ug5TOeNV6gBiFeWPGFN9MuhOf23Q9Ifjh" crossOrigin="anonymous" />
            <title>We Don't Waste Food</title>

            <div className="container mt-5">
                <div className="row">
                    <div className="col" />
                    <div className="col-md-4 card p-4">
                        <h3 className="text-primary text-center mb-4">Enter New Password</h3>
                        <form className="form-group" onSubmit={postdata}>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                            {errorMsg && (
                                <div className="text-danger text-center mb-3">{errorMsg}</div>
                            )}
                            <div className="text-center">
                                <button type="submit" className="btn btn-primary">Reset Password</button>
                            </div>
                        </form>
                    </div>
                    <div className="col" />
                </div>
            </div>

            <div className="container pb-5 mb-5" />
            <div className="container pb-5 mb-5" />
        </div>
    );
}

export default NewPassword;
