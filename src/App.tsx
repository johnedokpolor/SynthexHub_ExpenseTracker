import React, {
  useState,
  useMemo,
  useCallback,
  useRef,
  useEffect,
} from "react";
import "./index.css";

// Defining types for our expense data
interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string;
}

interface ItemProps {
  expense: Expense;
  onDelete: (id: number) => void;
}

const ExpenseItem: React.FC<ItemProps> = React.memo(({ expense, onDelete }) => (
  <div className="expense-row">
    <div>
      <p className="desc-main">{expense.description}</p>
      <span style={{ fontSize: "0.7rem", color: "#94a3b8" }}>
        {expense.date}
      </span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
      <span className="cost-tag">-${expense.amount.toFixed(2)}</span>
      <button
        onClick={() => onDelete(expense.id)}
        style={{
          border: "none",
          background: "none",
          cursor: "pointer",
          color: "#cbd5e1",
        }}
      >
        ✕
      </button>
    </div>
  </div>
));

const ExpenseTracker: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<string>("");

  // Explicitly typing the ref to avoid 'never' errors
  const descriptionInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Initial fetch from mock API
    console.log("useeffect hit");
    setExpenses([
      {
        id: 1,
        description: "Software License",
        amount: 29.99,
        date: "2026-04-30",
      },
    ]);
    descriptionInputRef.current?.focus(); // Managed focus
  }, [expenses]);

  // Performance optimization for total
  const total = useMemo(() => {
    console.log("recalculating...");

    return expenses.reduce((acc, curr) => acc + curr.amount, 0);
  }, [expenses]);

  // Performance optimization for list actions
  const deleteExpense = useCallback((id: number) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    const newExpense: Expense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      date: new Date().toLocaleDateString(),
    };

    setExpenses((prev) => [...prev, newExpense]);
    setDescription("");
    setAmount("");
    descriptionInputRef.current?.focus();
  };

  return (
    <div className="app-wrapper">
      <div className="glass-card">
        <div className="balance-display">
          <span
            className="custom-label"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Total Spending
          </span>
          <span className="amount-text">${total.toFixed(2)}</span>
        </div>

        <form onSubmit={handleSubmit} className="input-stack">
          <div>
            <label className="custom-label">Description</label>
            <input
              ref={descriptionInputRef}
              className="modern-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What was it for?"
            />
          </div>
          <div>
            <label className="custom-label">Amount</label>
            <input
              className="modern-input"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>
          <button type="submit" className="primary-button">
            Add Transaction
          </button>
        </form>

        <div style={{ marginTop: "2.5rem" }}>
          <h3 className="custom-label">History</h3>
          {expenses.map((e) => (
            <ExpenseItem key={e.id} expense={e} onDelete={deleteExpense} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
