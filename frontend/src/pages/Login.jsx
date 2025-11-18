import { useState } from "react";
import axios from "axios";

export default function Login({ setAuth }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const login = async () => {
    if (!email || !pass) {
      setErr("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password: pass
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      setAuth(true);
    } catch (error) {
      if (error.response && error.response.data?.msg) {
        setErr(error.response.data.msg);
      } else {
        setErr("Login failed");
      }
    }
  };

  return (
    <div style={{ padding: 50, maxWidth: 400, margin: "auto" }}>
      <h2>Login</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
      />
      <input
        type="password"
        placeholder="Password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
      />
      <button
        onClick={login}
        style={{ width: "100%", padding: 10, background: "blue", color: "white" }}
      >
        Login
      </button>
      {err && <p style={{ color: "red", marginTop: 10 }}>{err}</p>}
    </div>
  );
}
