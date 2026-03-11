import "./Sidebar.css"
import { GiWallet } from "react-icons/gi";
import { MdOutlineDashboard } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { LiaMoneyBillSolid } from "react-icons/lia";
import { FaChartPie } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";
import { Link } from "react-router-dom"

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <header className="header">
                <GiWallet className="logo" />
                <h1 className="title">CoinsKeeper</h1>
            </header>

            <nav className="sidebar-nav">
                <ul>
                    <li className="navigation"><MdOutlineDashboard /><Link to="/">Dashboard</Link></li>
                    <li className="navigation"><IoIosAddCircleOutline /><Link to="/AddEntry">Add Entry</Link></li>
                    <li className="navigation"><LiaMoneyBillSolid /><Link to="/MonthlyBills">Monthly Bills</Link></li>
                    <li className="navigation"><FaChartPie /><Link to="/Budget">Budget</Link></li>
                    <li className="navigation"><LuTarget /><Link to="/Goals">Goals</Link></li>
                </ul>
            </nav>
        </aside>
    )
}