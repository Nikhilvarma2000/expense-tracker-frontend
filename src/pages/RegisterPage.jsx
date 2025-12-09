import { useState } from "react";
import { registerUser } from "../services/authService";

function RegisterPage({ goToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await registerUser({ name, email, password });
      setMessage(response.data.message);
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>
          Start tracking your expenses easily
        </p>

        {message && <p style={styles.success}>{message}</p>}
        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />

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
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?
        </p>

        <button
          type="button"
          onClick={goToLogin}
          style={styles.secondaryBtn}
        >
          Back to Login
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
    background: "linear-gradient(135deg, #f4f6f8, #e8f5e9)",
    padding: "20px",
    boxSizing: "border-box",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#ffffff",
    padding: "28px",
    borderRadius: "16px",
    boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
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
    marginTop: "8px",
    padding: "12px",
    background: "linear-gradient(135deg, #4caf50, #66bb6a)",
    border: "none",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "bold",
    borderRadius: "8px",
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

  success: {
    background: "#e8f5e9",
    color: "#2e7d32",
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "10px",
    fontSize: "14px",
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

export default RegisterPage;
