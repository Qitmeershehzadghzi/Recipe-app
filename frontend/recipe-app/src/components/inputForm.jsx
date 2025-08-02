import React, { useState, useEffect } from "react";
import axios from "axios";

// Define the missing style objects
const formStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "16px",
  width: "100%",
  maxWidth: "420px",
  margin: "0 auto",
  boxShadow: "0 0 25px rgba(0,0,0,0.2)",
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  fontFamily: "Arial",
};

const inputStyle = {
  padding: "14px",
  fontSize: "16px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginBottom: "18px",
};

const buttonStyle = {
  padding: "14px",
  backgroundColor: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};

const textStyle = {
  fontSize: "14px",
  color: "#007bff",
  marginTop: "16px",
  textAlign: "center",
  cursor: "pointer",
  textDecoration: "underline",
};

const errorStyle = {
  color: "red",
  fontSize: "14px",
  marginTop: "10px",
  textAlign: "center",
};

export default function InputForm({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [signup, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Test backend connection on component mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await axios.get('http://localhost:5001');
      } catch (error) {
        setErr("Cannot connect to server. Please check your connection.");
      }
    };
    checkConnection();
  }, []);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setIsLoading(true);

    try {
      const endpoint = signup ? "signup" : "login";
      const res = await axios.post(`http://localhost:5001/${endpoint}`, {
        email,
        password,
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log("API Response:", res.data); // Debug log

      // More flexible response handling
      const token = res.data.token;
      const userData = res.data.user || res.data.User || res.data.newUser;

      if (!token || !userData) {
        throw new Error("Invalid response from server");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("userId", userData._id);
      localStorage.setItem("userEmail", userData.email);
      
      onLoginSuccess();
    } catch (error) {
      console.error("Auth error:", error);
      
      let errorMessage = "Authentication failed";
      if (error.response) {
        // Handle different backend error formats
        errorMessage = error.response.data?.message || 
                      error.response.data?.error || 
                      (typeof error.response.data === 'string' ? error.response.data : errorMessage);
      } else if (error.request) {
        errorMessage = "No response from server - check your network connection";
      } else {
        errorMessage = error.message || "An unexpected error occurred";
      }
      
      setErr(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form style={formStyle} onSubmit={handleOnSubmit}>
      <h2 style={{textAlign: 'center', marginBottom: '20px'}}>
        {signup ? "Sign Up" : "Login"}
      </h2>
      
      <label>Email</label>
      <input
        type="email"
        style={inputStyle}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label>Password</label>
      <input
        type="password"
        style={inputStyle}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={6}
      />

      <button 
        type="submit" 
        style={buttonStyle}
        disabled={isLoading}
      >
        {isLoading ? "Processing..." : (signup ? "Sign Up" : "Login")}
      </button>

      {err && (
        <div style={{...errorStyle, margin: '15px 0'}}>
          Error: {err}
        </div>
      )}

      <p style={textStyle} onClick={() => {
        setIsSignUp((prev) => !prev);
        setErr("");
      }}>
        {signup ? "Already have an account? Login" : "Create new account"}
      </p>
    </form>
  );
}