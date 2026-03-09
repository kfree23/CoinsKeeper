import { IoIosAddCircleOutline } from "react-icons/io";

export default function Budget() {
    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-Left">
                    <h1>Budget</h1>
                    <p>Keep your spending in check this month.</p>
                </div>

                <button className="header-button"><IoIosAddCircleOutline />New Budget</button>
            </div>
        </main>
    )
}