import "./Sidebar.css"
import { GiWallet } from "react-icons/gi";
import { MdOutlineDashboard } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { LiaMoneyBillSolid } from "react-icons/lia";
import { FaChartPie } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <header className="header">
                <GiWallet className="logo" />
                <h1 className="title">CoinsKeeper</h1>
            </header>

            <nav className="sidebar-nav">
                <ul>
                    <li className="navigation"><MdOutlineDashboard /><a href="#dashboard">Dashboard</a></li>
                    <li className="navigation"><IoIosAddCircleOutline /><a href="#add-entry">Add Entry</a></li>
                    <li className="navigation"><LiaMoneyBillSolid /><a href="#bills">Monthly Bills</a></li>
                    <li className="navigation"><FaChartPie /><a href="#budget">Budget</a></li>
                    <li className="navigation"><LuTarget /><a href="#goals">Goals</a></li>
                </ul>
            </nav>
        </aside>
    )
}