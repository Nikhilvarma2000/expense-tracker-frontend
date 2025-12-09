import { useEffect, useState } from "react";

function ExpensePage() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1
          style={{
            ...styles.title,
            fontSize: isMobile ? "26px" : "34px",
          }}
        >
          Expense Tracker 💸
        </h1>

        <p
          style={{
            ...styles.subtitle,
            fontSize: isMobile ? "14px" : "16px",
          }}
        >
          Track, manage, and analyze your expenses effortlessly
        </p>

        <div
          style={{
            ...styles.card,
            padding: isMobile ? "16px" : "22px",
            fontSize: isMobile ? "14px" : "15px",
          }}
        >
          <p style={{ margin: 0, lineHeight: "1.7" }}>
            ✅ Secure login with JWT <br />
            ✅ Add, edit & delete expenses <br />
            ✅ Monthly filter & totals <br />
            ✅ Clean & responsive dashboard
          </p>
        </div>

        <p
          style={{
            ...styles.footerText,
            fontSize: isMobile ? "13px" : "14px",
          }}
        >
          Frontend setup completed successfully 🎉
        </p>
      </div>
    </div>
  );
}

/* ================= RESPONSIVE STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #f4f6f8, #e8f5e9)",
    padding: "16px",
    boxSizing: "border-box",
  },

  container: {
    width: "100%",
    maxWidth: "540px",
    textAlign: "center",
  },

  title: {
    marginBottom: "12px",
    color: "#2e7d32",
    fontWeight: "700",
    lineHeight: "1.2",
  },

  subtitle: {
    color: "#555",
    marginBottom: "22px",
    lineHeight: "1.5",
  },

  card: {
    background: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
    margin: "0 auto",
  },

  footerText: {
    marginTop: "20px",
    color: "#666",
  },
};

export default ExpensePage;
