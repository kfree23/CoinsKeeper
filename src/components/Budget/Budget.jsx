import { IoIosAddCircleOutline } from "react-icons/io";
import budgetData from "../../data/budgetData";
import './Budget.css'
// import Modal from '../Modal/Modal'

export default function Budget() {
    const isModalOpen = true;

    const budgetTrackers = budgetData.map(budgetTracker => {
        const Logo = budgetTracker.logo

        const percentage = Math.round((budgetTracker.spent / budgetTracker.limit) * 100)

        return (
            <div key={budgetTracker.id} >
                <div className="budget-card">
                    <div className="card-heading">
                        <div
                            className="card-logo budget-logo"
                            style={{ backgroundColor: budgetTracker.color }}
                        >

                            <Logo />
                        </div>
                        <h3>{budgetTracker.name}</h3>
                    </div>
                    <div className="card-tracking">
                        <div className="card-money-contribution">
                            <p className="text-spacing">Spent</p>
                            <h3>${budgetTracker.spent}</h3>
                        </div>
                        <div className="budget-limit">
                            <p className="text-spacing">Limit</p>
                            <p>${budgetTracker.limit}</p>
                        </div>
                    </div>
                    <div className="card-progress-track">
                        <div
                            className="card-progress-bar"
                            style={{
                                width: `${(budgetTracker.spent / budgetTracker.limit) * 100}%`,
                                backgroundColor: budgetTracker.spent >= budgetTracker.limit
                                    ? "#E63757"
                                    : budgetTracker.color
                            }}
                        >
                        </div>
                    </div>
                    <p className="card-percent">{percentage}%</p>
                </div>
            </div>
        )
    })
    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Budget</h1>
                    <p>Keep your spending in check this month.</p>
                </div>

                <button className="header-button"><IoIosAddCircleOutline />New Budget</button>
            </div>


            <div className="budget-container">
                <div className="budget-container-header">
                    <div className="budget-container-header-left-right">
                        <div className="budget-container-header-left"><p>Monthly Overview</p>
                            <h1>$2,500<span>/$3,200</span></h1></div>
                        <div className="budget-container-header-right">
                            <p>Remaining</p>
                            <h3>$700</h3>
                        </div>
                    </div>
                    <div className="card-progress-track">
                        <div className="card-progress-bar" style={{ width: `${(2500 / 3200) * 100}%` }}  >
                        </div>
                    </div>
                    <p className="budget-percent">78.1% used</p>
                </div>
                {budgetTrackers}
            </div>
            {/* {isModalOpen && <Modal title="Add New Budget" name="Budget Name" submitText="Add Budget"/>} */}
        </main>
    )
}