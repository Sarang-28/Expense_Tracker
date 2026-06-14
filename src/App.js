
import ExpenseForm from "./Mycomponents/expenseform";
import ExpenseList from "./Mycomponents/expenselist";
import Header from "./Mycomponents/header";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import History from "./Mycomponents/history";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);
  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );
  const today = new Date().toISOString().split("T")[0];

  const dailyTotal = expenses
    .filter(exp => exp.date === today)
    .reduce((sum, exp) => sum + Number(exp.amount), 0);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter(exp => {
      const d = new Date(exp.date);
      return (
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((sum, exp) => sum + Number(exp.amount), 0);

  return (
    <div className="container mt-5">
      <h1 className="app-title text-center mb-4"> 🤔 Paise Gele Kuthe?</h1>
      <Header />
      
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ExpenseForm addExpense={addExpense} />

              <div className="mt-4">
                <h4>Total Expense: ₹{total}</h4>
                <h4>Today's Expense: ₹{dailyTotal}</h4>
                <h4>This Month: ₹{monthlyTotal}</h4>
              </div>

              <ExpenseList
                expenses={expenses}
                deleteExpense={deleteExpense}
              />
            </>
          }
        />


        <Route
          path="/history"
          element={
            <History expenses={expenses} />
          }
        />
      </Routes>
      <footer className="text-center mt-5">
  Made with ❤️ by Sarang
</footer>
    </div>

  );


}

export default App;