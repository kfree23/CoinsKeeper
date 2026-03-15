import "./Sidebar.css"
import { GiWallet } from "react-icons/gi";
import { MdOutlineDashboard } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { LiaMoneyBillSolid } from "react-icons/lia";
import { FaChartPie } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";
import { NavLink } from "react-router-dom"
import Hamburger from "../MobileNav/Hamburger";


export default function Sidebar() {
    return (
        <aside className="sidebar">
            <header className="header">
                <GiWallet className="logo" />
                <h1 className="title">CoinsKeeper</h1>
                <div className="hamburger-styles"><Hamburger/></div>
            </header>

            <nav className="sidebar-nav">
                <ul>
                    <li className="navigation"><MdOutlineDashboard /><NavLink to="/">Dashboard</NavLink></li>
                    <li className="navigation"><IoIosAddCircleOutline /><NavLink to="/AddEntry">Add Entry</NavLink></li>
                    <li className="navigation"><LiaMoneyBillSolid /><NavLink to="/MonthlyBills">Monthly Bills</NavLink></li>
                    <li className="navigation"><FaChartPie /><NavLink to="/Budget">Budget</NavLink></li>
                    <li className="navigation"><LuTarget /><NavLink to="/Goals">Goals</NavLink></li>
                </ul>
            </nav>
        </aside>
    )
}