import React, { useState } from "react";

function ExpenseTracker({ group, expenses, onAddExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(group.members[0] || "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setError("Please enter what the expense was for.");
      return;
    }

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      setError("Please enter a valid amount greater than 0.");
      return;
    }

    setError("");
    onAddExpense({
      id: Date.now(),
      description: description.trim(),
      amount: numericAmount,
      paidBy,
    });

    setDescription("");
    setAmount("");
  };

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const equalShare =
    group.members.length > 0 ? totalSpent / group.members.length : 0;

  return (
    <div className="container mt-4">
      {/* Group Detail */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="mb-1">{group.groupName}</h3>
            <span className="badge bg-primary">{group.category}</span>
          </div>
          {group.description && (
            <p className="text-muted mb-2">{group.description}</p>
          )}
          <div>
            <strong>Members: </strong>
            {group.members.join(", ")}
          </div>
        </div>
      </div>

      {/* Expense Form  */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <h4>Add Expense</h4>
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3">
          <label htmlFor="expDesc" className="form-label">
            Description
          </label>
          <input
            type="text"
            className="form-control"
            id="expDesc"
            placeholder="e.g., Dinner, Hotel Room, Bus Ticket"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="expAmount" className="form-label">
            Amount (₹)
          </label>
          <input
            type="number"
            className="form-control"
            id="expAmount"
            placeholder="e.g., 900"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="expPaidBy" className="form-label">
            Paid By
          </label>
          <select
            id="expPaidBy"
            className="form-select"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
          >
            {group.members.map((member) => (
              <option key={member} value={member}>
                {member}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-success">
          Add Expense
        </button>
      </form>

      {/* Expense List */}
      <h4>Expenses ({expenses.length})</h4>
      {expenses.length === 0 ? (
        <p className="text-muted">No expenses added yet.</p>
      ) : (
        <ul className="list-group mb-4">
          {expenses.map((exp) => (
            <li
              key={exp.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{exp.description}</strong>
                <div className="text-muted small">Paid by {exp.paidBy}</div>
              </div>
              <span className="badge bg-dark fs-6">₹{exp.amount}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Expense shared */}
      <div className="card bg-light mb-4">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <div className="text-muted small">Total Spent</div>
            <h4 className="mb-0">₹{totalSpent.toFixed(2)}</h4>
          </div>
          <div className="text-end">
            <div className="text-muted small">
              Equal Share ({group.members.length} people)
            </div>
            <h4 className="mb-0">₹{equalShare.toFixed(2)}</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpenseTracker;
