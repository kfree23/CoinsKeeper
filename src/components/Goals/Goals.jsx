import { IoIosAddCircleOutline } from "react-icons/io";
import goalsData from "../../data/goalsData";
import './Goals.css'
// import Modal from "../Modal/Modal"

export default function Goals() {
    const isModalOpen = true;

    const goals = goalsData.map(goal => {

        const Logo = goal.logo

        const percentage = Math.round((goal.current / goal.target) * 100)
        return (
            <div key={goal.id} className="goal-card">
                <div className="card-heading">
                    <div className="card-logo goal-logo"
                    style={{ backgroundColor: goal.color }}
                    >
                        <Logo />
                    </div>
                    <div className="card-tracking">
                        <div className="name-status">
                            <h3>{goal.name}</h3>
                            <p>{goal.status}</p>
                        </div>

                        <div className="card-money-contribution">
                            <p className="text-spacing">Target</p>
                            <p className="goal-target-text">${goal.target}</p>
                        </div>
                    </div>
                </div>
                <div className="card-tracking">
                    <div className="card-money-contribution">
                        <p className="text-spacing">Contributed</p>
                        <h3>${goal.current}</h3>
                    </div>
                </div>
                <div className="card-progress-track">
                    <div
                        className="card-progress-bar"
                        style={{
                            width: `${(goal.current / goal.target) * 100}%`,
                            backgroundColor: goal.current >= goal.target
                                ? "#E63757"
                                : goal.color
                        }}
                    >
                    </div>
                </div>
                <p className="card-percent">{percentage}%</p>
            </div>
        )
    })


    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Savings Goals</h1>
                    <p>Track progress towards your dreams.</p>
                </div>
                <button className="header-button"><IoIosAddCircleOutline />Add Goal</button>
            </div>
            <div className="goals-card-container">
                {goals}
            </div>

            {/* {isModalOpen && <Modal title="Add New Goal" name="Goal name" submitText="Add Goal"/>} */}
        </main>
    )
}