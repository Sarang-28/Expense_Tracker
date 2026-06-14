function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="mt-4">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="card p-3 mb-2 d-flex flex-row justify-content-between"
        >
          <div>
            <strong>{expense.title}</strong>
            <p>₹{expense.amount}</p>
<small>{expense.date}</small>
          </div>

          <button
            className="btn btn-danger"
            onClick={() => deleteExpense(expense.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;