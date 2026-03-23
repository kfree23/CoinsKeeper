import { useState } from 'react';
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import AddEntry from "./components/AddEntry/AddEntry";
import MonthlyBills from "./components/MonthlyBills/MonthlyBills"
import Budget from "./components/Budget/Budget"
import Goals from "./components/Goals/Goals"
import './index.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {

  const [ transactions, setTransactions ] = useState([]);
  const [ bills, setBills ] = useState([]);
  const [ budgets, setBudgets ] = useState([]);
  const [ goals, setGoals ] = useState([]);

  return (
    <BrowserRouter>
      <div>
        <div className="app">
          <Sidebar />
          <Routes>
            <Route path="/" element={<Dashboard transactions={transactions} />} />
            <Route path="/AddEntry" element={<AddEntry transactions={transactions} setTransactions={setTransactions} />} />
            <Route path="/MonthlyBills" element={<MonthlyBills />} />
            <Route path="/Budget" element={<Budget />} />
            <Route path="/Goals" element={<Goals />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}


