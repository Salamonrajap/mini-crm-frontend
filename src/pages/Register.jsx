import { useState } from "react";
import api from "../api/axios";

export default function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {

    try {

      await api.post("/auth/register", {
        name,
        email,
        password
      });

      alert("User registered successfully");

    } catch (error) {

      alert("Registration failed");

    }

  };

  return (

    <div>

      <h2>Register</h2>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button onClick={registerUser}>
        Register
      </button>

    </div>

  );

}