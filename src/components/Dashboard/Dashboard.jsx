import sampleData from "../../data/sampleData";
import { transactionData } from "../../data/transactionData";
import Chart from "./Chart"
import "./Dashboard.css"
import { IoIosAddCircleOutline } from "react-icons/io";


export default function Dashboard() {

    const overviewData = sampleData.map(data => {
        const Logo = data.logo;
        const TrendIcon = data.trendIcon;
        return (
            <div key={data.id} className="overview-single-box">
                <div className="box-heading">
                    <div className="overview-logo-styles"><Logo /></div>
                    <div className="trend-styles">
                        <div className="trend-icon-styles"><TrendIcon /></div>
                        <span>{data.trendValue}</span>
                    </div>
                </div>
                <div className="text-container">
                    <p className="data-text">{data.text}</p>
                    <h1>{data.balance}</h1>
                </div>
            </div>
        )
    })

    const transactions = transactionData.map(transaction => {
        return (
            <div key={transaction.id} className="transaction-styles">
                <p className="transaction-name">{transaction.name}</p>
                <p>{transaction.category}</p>
                <p>{transaction.amount}</p>
                <p>{transaction.date}</p>
                <p>{transaction.emoji}</p>
            </div>
        )
    })

    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Overview</h1>
                    <p>Here's whats happening with your money today.</p>
                </div>
                <button className="header-button"><IoIosAddCircleOutline />Add Entry</button>
            </div>

            <div className="overview-boxes">
                {overviewData}
            </div>

            <div className="main-middle">
                <Chart />
                <div className="activity">
                    <h3>Recent Activity</h3>
                    {transactions}
                </div>
            </div>
        </main>
    )
}