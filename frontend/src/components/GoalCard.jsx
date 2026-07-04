export default function GoalCard({ goal, onDelete }) {
  const progress = Math.min(
    (goal.savedAmount / goal.targetAmount) * 100,
    100
  );

  return (
    <div className="card shadow mb-3">
      <div className="card-body">
        <h5>{goal.title}</h5>

        <p className="mb-2">
          ₹{goal.savedAmount} / ₹{goal.targetAmount}
        </p>

        <div className="progress mb-3" style={{ height: "25px" }}>
          <div
            className="progress-bar bg-success"
            role="progressbar"
            style={{ width: `${progress}%` }}
          >
            {progress.toFixed(0)}%
          </div>
        </div>

        <p className="text-muted">
          Deadline: {new Date(goal.deadline).toLocaleDateString()}
        </p>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(goal._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}