import "./MobileNav.css"
import { MdOutlineDashboard } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { LiaMoneyBillSolid } from "react-icons/lia";
import { FaChartPie } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";

export default function MobileNav() {
    return (
        <aside className="mobile-sidebar">
            <nav className="mobile-sidebar-nav">
                <ul>
                    <li className="mobile-navigation"><MdOutlineDashboard /><a href="#dashboard">Dashboard</a></li>
                    <li className="mobile-navigation"><IoIosAddCircleOutline /><a href="#add-entry">Add Entry</a></li>
                    <li className="mobile-navigation"><LiaMoneyBillSolid /><a href="#bills">Monthly Bills</a></li>
                    <li className="mobile-navigation"><FaChartPie /><a href="#budget">Budget</a></li>
                    <li className="mobile-navigation"><LuTarget /><a href="#goals">Goals</a></li>
                </ul>
            </nav>
        </aside>
    )
}