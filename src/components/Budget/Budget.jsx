import { IoIosAddCircleOutline } from "react-icons/io";
import budgetData from "../../data/budgetData";
import './Budget.css'

export default function Budget() {

    const budgetTrackers = budgetData.map(budgetTracker => {
        const Logo = budgetTracker.logo

        return (
            <div key={budgetTracker.id} >
                <div className="budget-heading">
                    <div className="budget-logo"><Logo style={{ backgroundColor: budgetTracker.color }} /></div>
                    <h3>{budgetTracker.name}</h3>
                </div>
                <p>Spent</p>
                <h3>{budgetTracker.spent}</h3>
                <p>Limit</p>
                <p>{budgetTracker.limit}</p>
            </div>
        )
    })
    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-Left">
                    <h1>Budget</h1>
                    <p>Keep your spending in check this month.</p>
                </div>

                <button className="header-button"><IoIosAddCircleOutline />New Budget</button>
            </div>


            <div className="budget-container">
                <div className="budget-container-header">
                    <div className="budget-container-header-left"><p>Monthly Overview</p>
                    <h1>$2,500<span>/$3,200</span></h1></div>
                    <div className="budget-container-header-right">
                        <p>Remaining</p>
                        <h3>$700</h3>
                    </div>
                </div>
                {budgetTrackers}
            </div>
        </main>
    )
}