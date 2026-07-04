export default function BudgetProgress({ summary }) {

  return (

    <div className="card shadow mt-4">

      <div className="card-body">

        <h4>Budget Usage</h4>

        <div className="progress mt-3">

          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${summary.budgetUsed}%` }}
          >

            {summary.budgetUsed}%

          </div>

        </div>

      </div>

    </div>

  );

}