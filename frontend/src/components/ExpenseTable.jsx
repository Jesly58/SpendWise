import ExpenseRow from "./ExpenseRow";

export default function ExpenseTable({
  expenses,
  fetchExpenses,
}) {

  return (

    <>
      <h3 className="mt-4 mb-3">
        Expense History
      </h3>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>

            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Description</th>
            <th width="180">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {expenses.length === 0 ? (

            <tr>

              <td
                colSpan="6"
                className="text-center"
              >

                No Expenses Found

              </td>

            </tr>

          ) : (

            expenses.map((expense) => (

              <ExpenseRow
                key={expense._id}
                expense={expense}
                fetchExpenses={fetchExpenses}
              />

            ))

          )}

        </tbody>

      </table>

    </>

  );

}