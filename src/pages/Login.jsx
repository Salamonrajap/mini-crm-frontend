import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

  try {

    const res = await api.post("/auth/login", {
      email,
      password
    });

    localStorage.setItem("token", res.data.token);

    alert("Login successful");

    navigate("/dashboard");

  } catch (error) {

    alert("Login failed");

  }

};

  return (
  <div className="container">

    <h2>Login</h2>

    <input
      placeholder="Email"
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={loginUser}>
      Login
    </button>

    <p>
      Don't have an account? <Link to="/register">Register</Link>
    </p>

  </div>
);

}