import { useEffect, useState } from "react";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseFilter from "../components/ExpenseFilter";
import ExpenseTable from "../components/ExpenseTable";

export default function Dashboard() {

  const [expenses, setExpenses] = useState([]);

  const [category, setCategory] = useState("");

  const [month, setMonth] = useState("");

  const fetchExpenses = async () => {

    try {

      const token = localStorage.getItem("token");

      let url = "/expenses?";

      if (category)
        url += `category=${category}&`;

      if (month)
        url += `month=${month}`;

      const res = await API.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setExpenses(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchExpenses();

  }, [category, month]);

  return (

    <>

      <Navbar />

      <div className="container mt-4">

        <ExpenseForm fetchExpenses={fetchExpenses} />

        <ExpenseFilter
          category={category}
          setCategory={setCategory}
          month={month}
          setMonth={setMonth}
        />

        <ExpenseTable
          expenses={expenses}
          fetchExpenses={fetchExpenses}
        />

      </div>

    </>

  );

}