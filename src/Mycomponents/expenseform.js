import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addExpense({
  id: Date.now(),
  title,
  amount,
  date,
});

    setTitle("");
    setAmount("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mt-3">
      <input
        type="text"
        className="form-control mb-2"
        placeholder=" Kashala Kharcha Kela? (Grocery,Shopping,Recharge,etc) "
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Kiti Kela? ₹"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <input
  type="date"
  className="form-control mb-2"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  required
/>

      <button className="btn btn-primary">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;