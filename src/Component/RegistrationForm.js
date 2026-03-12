import React, { useState } from "react";

function RegistrationForm() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const namePattern = /^[A-Za-z ]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    const addressPattern = /^[A-Za-z0-9\s,.-]{10,}$/;

    // Mandatory field check
    if(!name || !email || !password){
      alert("❌ Error: Name, Email and Password are mandatory fields");
      return;
    }

    // Name validation
    if(!namePattern.test(name)){
      alert("❌ Error: Name should contain only characters");
      return;
    }

    // Email validation
    if(!emailPattern.test(email)){
      alert("❌ Error: Enter a valid Email address");
      return;
    }

    // Password validation
    if(password.length < 6){
      alert("❌ Error: Password must be at least 6 characters");
      return;
    }

    // Phone validation
    if(phone && !phonePattern.test(phone)){
      alert("❌ Error: Phone number must contain exactly 10 digits");
      return;
    }

    // Address validation
    if(address && !addressPattern.test(address)){
      alert("❌ Error: Address must be at least 10 characters and contain valid text");
      return;
    }

    // Warning if optional fields empty
    if(!phone || !address){
      alert("⚠️ Warning: Phone or Address is optional but recommended");
    }

    alert("✅ Form Submitted Successfully");

  }

  return(
    <form className="form-container" onSubmit={handleSubmit}>

      <input
      type="text"
      placeholder="Enter Name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      />

      <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      />

      <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      />

      <input
      type="text"
      placeholder="Enter Phone (Optional)"
      value={phone}
      onChange={(e)=>setPhone(e.target.value)}
      />

      <input
      type="text"
      placeholder="Enter Address (Optional)"
      value={address}
      onChange={(e)=>setAddress(e.target.value)}
      />

      <button type="submit">Register</button>

    </form>
  );
}

export default RegistrationForm;

