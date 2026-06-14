function History({ expenses = [] }) {
  const grouped = {};

  expenses.forEach((expense) => {
    if (!expense.date) return;

    const date = new Date(expense.date);

    if (isNaN(date.getTime())) return;

    const year = date.getFullYear();
    const month = date.toLocaleString("default", {
      month: "long",
    });

    if (!grouped[year]) {
      grouped[year] = {};
    }

    if (!grouped[year][month]) {
      grouped[year][month] = [];
    }

    grouped[year][month].push(expense);
  });

  return (
    <div className="container mt-4">
      <h2>Expense History</h2>

      {Object.keys(grouped).length === 0 ? (
        <p>No expenses with dates found.</p>
      ) : (
        Object.keys(grouped)
          .sort((a, b) => b - a)
          .map((year) => (
            <div key={year}>
              <h3>{year}</h3>

              {Object.keys(grouped[year]).map((month) => {
                const total = grouped[year][month].reduce(
                  (sum, exp) => sum + Number(exp.amount),
                  0
                );

                return (
                  <div key={month} className="card p-3 mb-3">
                    <h5>{month}</h5>
                    <h6>Total: ₹{total}</h6>

                    {grouped[year][month].map((exp) => (
                      <p key={exp.id}>
                        {exp.date} - ₹{exp.amount} - {exp.title}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          ))
      )}
    </div>
  );
}

export default History;