import { useState } from "react";
import { loginUser } from "../services/authService";

function LoginPage({ onLoginSuccess, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ✅ CALL LOGIN API
      const response = await loginUser({ email, password });

      // ✅ BACKEND RETURNS JWT INSIDE `message`
      const token = response.data.message;

      if (!token) {
        throw new Error("Token not received");
      }

      // ✅ TEMP: derive username from email
      const userName = email.split("@")[0];

      // ✅ CLEAR OLD DATA
      localStorage.clear();

      // ✅ STORE AUTH DATA
      localStorage.setItem("token", token);
      localStorage.setItem("userName", userName);

      // ✅ CONTINUE TO DASHBOARD
      onLoginSuccess();
    } catch (err) {
      console.error("Login failed:", err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>
          Login to manage your expenses
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button
            type="submit"
            style={styles.primaryBtn}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.footerText}>
          Don’t have an account?
        </p>

        <button
          type="button"
          style={styles.secondaryBtn}
          onClick={goToRegister}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "linear-gradient(135deg, #f4f6f8, #e8f5e9)",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    padding: "28px",
    borderRadius: "16px",
    background: "#ffffff",
    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
    textAlign: "center",
  },

  title: {
    marginBottom: "6px",
    fontSize: "24px",
    color: "#333",
  },

  subtitle: {
    fontSize: "14px",
    color: "#777",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
  },

  primaryBtn: {
    marginTop: "10px",
    padding: "12px",
    background: "linear-gradient(135deg, #4caf50, #66bb6a)",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "bold",
    color: "#fff",
    cursor: "pointer",
  },

  secondaryBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    background: "#f1f1f1",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  footerText: {
    marginTop: "16px",
    fontSize: "14px",
    color: "#555",
  },

  error: {
    background: "#fdecea",
    color: "#c62828",
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "10px",
    fontSize: "14px",
  },
};

export default LoginPage;
