import React, { useState, useContext } from "react";
import { AuthContext } from "../context/auth-context";
import { useNavigate } from "react-router-dom"; // ✅ useNavigate
import { useHttpClient } from "../hooks/http-hook";
import { BASE_API_URL } from "../api/api";


function Signup() {
  const auth = useContext(AuthContext);
  const { sendRequest } = useHttpClient();
  const navigate = useNavigate();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [type, setType] = useState("NGO");
  const [gender, setGender] = useState("Male");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [image, setImage] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChangeGender = (e) => setGender(e.target.value);
  const handleChangeType = (e) => setType(e.target.value);

  // Upload image to Cloudinary
  const uploadImage = async () => {
    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", process.env.REACT_APP_IMG_UPLOAD);
    data.append("cloud_name", process.env.REACT_APP_IMG_CLOUD);

    const res = await fetch(process.env.REACT_APP_IMG_URL, {
      method: "POST",
      body: data,
    });
    const dataRes = await res.json();
    return dataRes.url;
  };

  // Form submission
  const postData = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (password !== confPassword) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    try {
      let imageUrl = "";
      if (image) {
        imageUrl = await uploadImage();
      }

      const response = await sendRequest(
        `${BASE_API_URL}/signup`,
        "POST",
        JSON.stringify({
          fullname,
          email,
          password,
          mobile,
          type,
          gender,
          address,
          city,
          state,
          Url: imageUrl,
        }),
        {
          "Content-Type": "application/json",
        }
      );

      if (!response.userId) {
        setErrorMsg(response.message || "Signup failed. Try again.");
        return;
      }

      auth.login(response.userId, response.token);
      navigate("/"); // redirect to home after signup
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 card p-4">
          <h4 className="text-danger text-center mb-4">SIGN UP</h4>
          {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
          <form onSubmit={postData}>
            <div className="mb-3">
              <label htmlFor="inputFullname" className="form-label">Full Name</label>
              <input type="text" className="form-control" id="inputFullname" value={fullname}
                onChange={(e) => setFullname(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="inputEmail" className="form-label">Email</label>
              <input type="email" className="form-control" id="inputEmail" value={email}
                onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="inputPassword" className="form-label">Password</label>
              <input type="password" className="form-control" id="inputPassword" value={password}
                onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="inputConfPassword" className="form-label">Confirm Password</label>
              <input type="password" className="form-control" id="inputConfPassword" value={confPassword}
                onChange={(e) => setConfPassword(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="mobile" className="form-label">Mobile No</label>
              <input type="tel" className="form-control" id="mobile" maxLength="10" value={mobile}
                onChange={(e) => setMobile(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="gender" className="form-label">Gender</label>
              <select className="form-control" value={gender} onChange={handleChangeGender}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="type" className="form-label">Type</label>
              <select className="form-control" value={type} onChange={handleChangeType}>
                <option value="NGO">NGO</option>
                <option value="Restaurant">Restaurant</option>
                <option value="Team">Team</option>
                <option value="Individual">Individual</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <input type="text" className="form-control" id="address" value={address}
                onChange={(e) => setAddress(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="city" className="form-label">City</label>
              <input type="text" className="form-control" id="city" value={city}
                onChange={(e) => setCity(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="state" className="form-label">State</label>
              <input type="text" className="form-control" id="state" value={state}
                onChange={(e) => setState(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="imageUpload" className="form-label">Upload Your Image</label>
              <input type="file" className="form-control" id="imageUpload" onChange={(e) => setImage(e.target.files[0])} required />
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-danger">Sign Up</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
