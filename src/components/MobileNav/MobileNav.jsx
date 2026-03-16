import "./MobileNav.css"
import { MdOutlineDashboard } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { LiaMoneyBillSolid } from "react-icons/lia";
import { FaChartPie } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";
import { NavLink } from "react-router-dom";

export default function MobileNav() {
    return (
        <aside className="mobile-sidebar">
            
            <nav className="mobile-sidebar-nav">
                <ul>
                    <li className="mobile-navigation">
                        <MdOutlineDashboard />
                        <NavLink to="/">Dashboard</NavLink>
                    </li>
                    <li className="mobile-navigation"><IoIosAddCircleOutline /><NavLink to="/AddEntry">Add Entry</NavLink></li>
                    <li className="mobile-navigation"><LiaMoneyBillSolid /><NavLink to="/MonthlyBills">Monthly Bills</NavLink></li>
                    <li className="mobile-navigation"><FaChartPie /><NavLink to="/Budget">Budget</NavLink></li>
                    <li className="mobile-navigation"><LuTarget /><NavLink to="/Goals">Goals</NavLink></li>
                </ul>
            </nav>
        </aside>
    )
}