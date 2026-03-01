import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import MobileNav from "./components/MobileNav/MobileNav";
import './index.css';

export default function App() {
  return (
    <div>
      <div className="app">
        <Sidebar />
        <Dashboard />
      </div>
      <MobileNav />
    </div>
  )
}


