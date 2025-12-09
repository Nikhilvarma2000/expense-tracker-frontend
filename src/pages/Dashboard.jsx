import { useEffect, useState } from "react";
import {
  getAllExpenses,
  deleteExpense,
  filterExpenses,
} from "../services/expenseService";
import ExpenseForm from "../components/expense/ExpenseForm";

function Dashboard({ onLogout }) {
  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [userName, setUserName] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const loadExpenses = async () => {
    const res = await getAllExpenses();
    setExpenses(res.data);
  };

  useEffect(() => {
    loadExpenses();
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    await deleteExpense(id);
    loadExpenses();
  };

  const handleFilter = async () => {
    const res = await filterExpenses(year, month);
    setExpenses(res.data);
  };

  const totalAmount = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Expense Tracker 💸</h2>
          {userName && (
            <p style={styles.greeting}>
              Hi, <strong>{userName}</strong> 👋
            </p>
          )}
        </div>

        <button
          style={styles.logoutBtn}
          onClick={() => {
            localStorage.clear();
            onLogout();
          }}
        >
          Logout
        </button>
      </header>

      {/* FILTER */}
      <section style={styles.filterCard}>
        <div style={styles.filterItem}>
          <label>Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.filterItem}>
          <label>Month</label>
          <input
            type="number"
            min="1"
            max="12"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.filterActions}>
          <button style={styles.applyBtn} onClick={handleFilter}>
            Apply
          </button>
          <button style={styles.resetBtn} onClick={loadExpenses}>
            Reset
          </button>
        </div>
      </section>

      {/* SUMMARY */}
      <section style={styles.summaryBar}>
        <div style={styles.summaryPrimary}>
          <p>Total Expense</p>
          <h2>₹ {totalAmount.toFixed(2)}</h2>
        </div>

        <div style={styles.summarySecondary}>
          <p>Entries</p>
          <h2>{expenses.length}</h2>
        </div>
      </section>

      {/* FORM */}
      <ExpenseForm
        onExpenseAdded={loadExpenses}
        selectedExpense={selectedExpense}
        clearEdit={() => setSelectedExpense(null)}
      />

      {/* ✅ MOBILE: CARDS | DESKTOP: TABLE */}
      {isMobile ? (
        <section style={styles.cardList}>
          {expenses.length === 0 && (
            <div style={styles.empty}>No expenses found</div>
          )}

          {expenses.map((e) => (
            <div key={e.id} style={styles.card}>
              <div>
                <strong>{e.title}</strong>
                <p style={styles.cardMeta}>{e.category}</p>
                <p style={styles.cardMeta}>{e.expenseDate}</p>
              </div>

              <h3 style={styles.amount}>₹ {e.amount}</h3>

              <div style={styles.cardActions}>
                <button
                  style={styles.editBtn}
                  onClick={() => setSelectedExpense(e)}
                >
                  Edit
                </button>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(e.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <section style={styles.tableWrapper}>
          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <span>Title</span>
              <span>Amount</span>
              <span>Category</span>
              <span>Date</span>
              <span>Actions</span>
            </div>

            {expenses.map((e) => (
              <div key={e.id} style={styles.tableRow}>
                <span>{e.title}</span>
                <span>₹{e.amount}</span>
                <span>{e.category}</span>
                <span>{e.expenseDate}</span>
                <span style={styles.actions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => setSelectedExpense(e)}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(e.id)}
                  >
                    Delete
                  </button>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  page: {
    background: "#f4f6f8",
    minHeight: "100vh",
    padding: "16px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
  },

  greeting: { fontSize: "14px", color: "#555" },

  logoutBtn: {
    background: "#e53935",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
  },

  filterCard: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "12px",
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    marginTop: "16px",
  },

  filterItem: { display: "flex", flexDirection: "column" },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  filterActions: { display: "flex", gap: "10px" },

  applyBtn: {
    flex: 1,
    background: "#4caf50",
    color: "#fff",
    borderRadius: "8px",
    border: "none",
    padding: "10px",
  },

  resetBtn: {
    flex: 1,
    borderRadius: "8px",
    border: "none",
    padding: "10px",
  },

  summaryBar: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "12px",
    marginTop: "16px",
  },

  summaryPrimary: {
    background: "#4caf50",
    color: "#fff",
    padding: "16px",
    borderRadius: "12px",
  },

  summarySecondary: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
  },

  /* ✅ MOBILE CARDS */
  cardList: { marginTop: "20px", display: "grid", gap: "14px" },

  card: {
    background: "#fff",
    borderRadius: "14px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  cardMeta: {
    fontSize: "13px",
    color: "#666",
  },

  amount: {
    margin: 0,
    color: "#4caf50",
  },

  cardActions: {
    display: "flex",
    gap: "10px",
  },

  /* ✅ TABLE */
  tableWrapper: { marginTop: "24px", overflowX: "auto" },

  table: { minWidth: "700px", background: "#fff" },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
    padding: "12px",
    background: "#eee",
    fontWeight: "bold",
  },

  tableRow: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
    padding: "12px",
    borderBottom: "1px solid #f0f0f0",
  },

  actions: { display: "flex", gap: "6px" },

  editBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
  },

  deleteBtn: {
    background: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#777",
  },
};

export default Dashboard;
