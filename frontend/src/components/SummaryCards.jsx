export default function SummaryCards({ summary }) {
  return (
    <div className="row">

      <div className="col-md-3 mb-3">
        <div className="card bg-primary text-white shadow text-center">
          <div className="card-body">
            <h5>Total Spending</h5>
            <h3>₹ {summary.totalExpenses}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-3">
        <div className="card bg-success text-white shadow text-center">
          <div className="card-body">
            <h5>Monthly Budget</h5>
            <h3>₹ {summary.monthlyBudget}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-3">
        <div className="card bg-warning text-dark shadow text-center">
          <div className="card-body">
            <h5>Remaining Budget</h5>
            <h3>₹ {summary.remainingBudget}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-3">
        <div className="card bg-info text-white shadow text-center">
          <div className="card-body">
            <h5>Transactions</h5>
            <h3>{summary.transactionCount}</h3>
          </div>
        </div>
      </div>

    </div>
  );
}