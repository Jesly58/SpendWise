export default function ExpenseFilter({
  category,
  setCategory,
  month,
  setMonth,
}) {
  return (
    <div className="card mt-4 mb-4">
      <div className="card-body">

        <div className="row">

          <div className="col-md-6">
            <label className="form-label">
              Category
            </label>

            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Education</option>
              <option>Health</option>
              <option>Bills</option>
              <option>Others</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">
              Month
            </label>

            <select
              className="form-select"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option value="">All Months</option>

              <option value="1">January</option>
              <option value="2">February</option>
              <option value="3">March</option>
              <option value="4">April</option>
              <option value="5">May</option>
              <option value="6">June</option>
              <option value="7">July</option>
              <option value="8">August</option>
              <option value="9">September</option>
              <option value="10">October</option>
              <option value="11">November</option>
              <option value="12">December</option>

            </select>
          </div>

        </div>

      </div>
    </div>
  );
}