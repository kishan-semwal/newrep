import { useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";

// ---------- Login Component ----------
function Login({ setAuth, switchToSignup }) {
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
        password: pass,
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
      <p style={{ marginTop: 10 }}>
        Don't have an account?{" "}
        <button onClick={switchToSignup} style={{ color: "blue" }}>
          Sign Up
        </button>
      </p>
    </div>
  );
}

// ---------- Signup Component ----------
function Signup({ switchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");

  const signup = async () => {
    if (!name || !email || !pass) {
      setErr("Please fill all fields");
      setSuccess("");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        name,
        email,
        password: pass,
      });

      setSuccess(res.data.message);
      setErr("");
    } catch (error) {
      if (error.response && error.response.data?.msg) {
        setErr(error.response.data.msg);
      } else {
        setErr("Signup failed");
      }
      setSuccess("");
    }
  };

  return (
    <div style={{ padding: 50, maxWidth: 400, margin: "auto" }}>
      <h2>Sign Up</h2>
      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
      />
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
        onClick={signup}
        style={{ width: "100%", padding: 10, background: "green", color: "white" }}
      >
        Sign Up
      </button>
      {err && <p style={{ color: "red", marginTop: 10 }}>{err}</p>}
      {success && <p style={{ color: "green", marginTop: 10 }}>{success}</p>}
      <p style={{ marginTop: 10 }}>
        Already have an account?{" "}
        <button onClick={switchToLogin} style={{ color: "blue" }}>
          Login
        </button>
      </p>
    </div>
  );
}

// ---------- Main App ----------
export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));
  const [showSignup, setShowSignup] = useState(false);

  if (auth) return <Dashboard setAuth={setAuth} />;

  return showSignup ? (
    <Signup switchToLogin={() => setShowSignup(false)} />
  ) : (
    <Login setAuth={setAuth} switchToSignup={() => setShowSignup(true)} />
  );
}
