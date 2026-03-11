import { IoIosAddCircleOutline } from "react-icons/io";

export default function Goals() {
    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Savings Goals</h1>
                    <p>Track progress towards your dreams</p>
                </div>
                <button className="header-button"><IoIosAddCircleOutline />Add Goal</button>
            </div>
        </main>
    )
}