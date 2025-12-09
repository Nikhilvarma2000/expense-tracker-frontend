import { useEffect, useState } from "react";
import { deleteExpense } from "../../services/expenseService";

function ExpenseList({ expenses = [], onRefresh }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;

    try {
      await deleteExpense(id);
      onRefresh();
    } catch {
      alert("Failed to delete expense");
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Expenses</h3>

      {expenses.length === 0 && (
        <div style={styles.empty}>No expenses found</div>
      )}

      {/* ✅ MOBILE VIEW */}
      {isMobile && expenses.length > 0 && (
        <div style={styles.mobileList}>
          {expenses.map((exp) => (
            <div key={exp.id} style={styles.mobileCard}>
              <div>
                <strong>{exp.title}</strong>
                <p style={styles.meta}>{exp.category}</p>
                <p style={styles.meta}>{exp.expenseDate}</p>
              </div>

              <h3 style={styles.amount}>₹ {exp.amount}</h3>

              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(exp.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ✅ DESKTOP VIEW */}
      {!isMobile && expenses.length > 0 && (
        <div style={styles.tableWrapper}>
          <div style={styles.header}>
            <span>Title</span>
            <span>Amount</span>
            <span>Category</span>
            <span>Date</span>
            <span>Actions</span>
          </div>

          {expenses.map((exp) => (
            <div key={exp.id} style={styles.row}>
              <span>{exp.title}</span>
              <span style={styles.amount}>₹{exp.amount}</span>
              <span>{exp.category}</span>
              <span>{exp.expenseDate}</span>
              <span>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(exp.id)}
                >
                  Delete
                </button>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= RESPONSIVE STYLES ================= */

const styles = {
  card: {
    marginTop: "24px",
    background: "#ffffff",
    padding: "16px",
    borderRadius: "14px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
  },

  title: {
    marginBottom: "14px",
    fontSize: "18px",
    color: "#333",
  },

  /* ✅ MOBILE */
  mobileList: {
    display: "grid",
    gap: "14px",
  },

  mobileCard: {
    background: "#f9fafc",
    padding: "16px",
    borderRadius: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  meta: {
    fontSize: "13px",
    color: "#666",
  },

  amount: {
    color: "#4caf50",
    margin: 0,
  },

  /* ✅ DESKTOP TABLE */
  tableWrapper: {
    overflowX: "auto",
  },

  header: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
    padding: "12px",
    background: "#f0f0f0",
    fontWeight: "bold",
    minWidth: "700px",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
    padding: "12px",
    borderBottom: "1px solid #eee",
    alignItems: "center",
    minWidth: "700px",
  },

  deleteBtn: {
    background: "#d32f2f",
    border: "none",
    color: "#fff",
    padding: "10px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#777",
  },
};

export default ExpenseList;
