import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import AddEntry from "./components/AddEntry/AddEntry";
import MobileNav from "./components/MobileNav/MobileNav";
import './index.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <div className="app">
          <Sidebar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-entry" element={<AddEntry />} />
          </Routes>
        </div>
        <MobileNav />
      </div>
    </BrowserRouter>
  )
}


