import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [isLogin, setIsLogin] = useState(true); // Toggle between login/signup
  const [name, setName] = useState(""); // For signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate(); // Enable navigation

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || (!isLogin && !name)) {
      setMessage("Please fill in all required fields.");
      return;
    }

    try {
      if (isLogin) {
        // Login logic
        const response = await fetch("http://localhost:4001/users");
        const users = await response.json();

        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
          setEmail("");
          setPassword("");
          setMessage(""); // Clear any previous message
          
          // Navigate to App page
          navigate("/app");
        } else {
          setMessage("Invalid email or password.");
        }
      } else {
        // Signup logic
        const response = await fetch("http://localhost:4001/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const result = await response.json();

        if (!response.ok) {
          setMessage(result.error || "Signup failed");
        } else {
          setMessage(`Account created successfully! Welcome ${result.name}`);
          setName("");
          setEmail("");
          setPassword("");
          setIsLogin(true); // Switch to login after signup
        }
      }
    } catch (err) {
      console.error(err);
      setMessage(isLogin ? "Login failed." : "Signup failed. Please try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
 
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="card-title text-center mb-3">
          {isLogin ? "Login" : "Sign Up"}
        </h3>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-2">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <div className="text-center">
          <button
            className="btn btn-link"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </button>
        </div>
        {message && <div className="alert alert-info mt-3">{message}</div>}
      </div>
    </div>
  );
};

export default Login;
