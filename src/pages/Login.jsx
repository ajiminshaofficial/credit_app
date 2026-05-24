
import loginImage from "../assets/kojoo.jpg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFingerprint } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");

const [error, setError] = useState("");
const [firstName, setfirstName] = useState("")
const [lastName, setlastName] = useState("")
const [phNumber, setphNumber] = useState("")

const handleSubmit = (e) => {
  e.preventDefault();

  if (!email.trim() || !phNumber.trim()) {
    setError("Email and Phone Number are required");
    return;
  }

  setError("");
  navigate("/dashboard");
};

  return (
    <div className="mobile-container">
      <div className="page-content">

               <img
               style={{paddingLeft:'30px'}}
          src={loginImage}
          alt="login"
          className="login-image"
        />

        <form onSubmit={handleSubmit}>

  <input
  type="number"
  placeholder="Phone Number"
  value={phNumber}
  onChange={(e) => setphNumber(e.target.value)}
  style={inputStyle}
/>
  <input
  type="text"
  placeholder="First Name"
  value={firstName}
  onChange={(e) => setfirstName(e.target.value)}
  style={inputStyle}
/>
  <input
  type="text"
  placeholder="Last Name"
  value={lastName}
  onChange={(e) => setlastName(e.target.value)}
  style={inputStyle}
/>
          <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={inputStyle}
/>



          {error && (
  <p style={{ color: "red", marginBottom: "10px" }}>
    {error}
  </p>
)}

<p><FaFingerprint style={{color:'blue'}}/> Use biometric Login</p>

          <button style={buttonStyle}>
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  background: "#2f80ed",
  color: "#fff"
};

export default Login;