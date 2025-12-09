import { useEffect, useState } from "react";
import { createExpense, updateExpense } from "../../services/expenseService";

function ExpenseForm({ onExpenseAdded, selectedExpense, clearEdit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("GENERAL");
  const [expenseDate, setExpenseDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedExpense) {
      setTitle(selectedExpense.title);
      setAmount(selectedExpense.amount);
      setCategory(selectedExpense.category);
      setExpenseDate(selectedExpense.expenseDate);
    }
  }, [selectedExpense]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        title,
        amount: Number(amount),
        category,
        expenseDate,
      };

      if (selectedExpense) {
        await updateExpense(selectedExpense.id, payload);
        clearEdit();
      } else {
        await createExpense(payload);
      }

      setTitle("");
      setAmount("");
      setCategory("GENERAL");
      setExpenseDate(new Date().toISOString().split("T")[0]);
      onExpenseAdded();
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.wrapper}>
      <div style={styles.container}>
        <h3 style={styles.heading}>
          {selectedExpense ? "✏️ Edit Expense" : "➕ Add Expense"}
        </h3>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Expense title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            style={styles.input}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.input}
          >
            <option value="GENERAL">General</option>
            <option value="FOOD">Food</option>
            <option value="TRAVEL">Travel</option>
            <option value="BILLS">Bills</option>
          </select>

          <input
            type="date"
            value={expenseDate}
            onChange={(e) => setExpenseDate(e.target.value)}
            required
            style={styles.input}
          />

          {/* ✅ BUTTON ROW */}
          <div style={styles.buttonRow}>
            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.primaryBtn,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading
                ? "Saving..."
                : selectedExpense
                ? "Update Expense"
                : "Add Expense"}
            </button>

            {selectedExpense && (
              <button
                type="button"
                onClick={clearEdit}
                style={styles.secondaryBtn}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

/* ================= ACTUALLY PERFECT STYLES ================= */

const styles = {
  /* ✅ centers + constrains width */
  wrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: "24px",
    padding: "0 12px",
  },

  container: {
    width: "100%",
    maxWidth: "900px", // ✅ THIS fixes 90% of your “not fitting” issue
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
  },

  heading: {
    marginBottom: "16px",
    fontSize: "18px",
  },

  /* ✅ auto responsive grid – no JS */
  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },

  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  /* ✅ buttons always align properly */
  buttonRow: {
    gridColumn: "1 / -1",
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "8px",
  },

  primaryBtn: {
    flex: 1,
    minWidth: "180px",
    background: "#4caf50",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },

  secondaryBtn: {
    flex: 1,
    minWidth: "180px",
    background: "#eeeeee",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    cursor: "pointer",
  },
};

export default ExpenseForm;
