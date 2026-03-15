import React from "react";
import sampleData from "../../data/sampleData";
import { transactionData } from "../../data/transactionData";
import Chart from "./Chart"
import "./Dashboard.css"
import { IoIosAddCircleOutline } from "react-icons/io";
import { NavLink } from "react-router-dom";
import Hamburger from "../MobileNav/Hamburger";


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

    const transactions = transactionData.map((transaction, index) => {
        return (
            <React.Fragment key={transaction.id}>
                <div className="transaction-styles">
                    <p className="emoji">{transaction.emoji}</p>
                    <div className="transaction-container">
                        <p className="transaction-name">{transaction.name}</p>
                        <p className="transaction-category">{transaction.category}</p>
                    </div>
                    <div className="transaction-amount-date">
                        <p className="transaction-amount">{transaction.amount}</p>
                        <p className="transaction-date">{transaction.date}</p>
                    </div>
                </div>
                {index < transactionData.length - 1 && <hr />}
            </React.Fragment>
        )
    })

    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Overview</h1>
                    <p>Here's whats happening with your money today.</p>
                    <Hamburger/>
                </div>
                <NavLink to="/AddEntry" className="header-button">
                    <IoIosAddCircleOutline />Add Entry
                </NavLink>
            </div>

            <div className="overview-boxes">
                {overviewData}
            </div>

            <div className="main-middle">
                <Chart />
                <div className="activity">
                    <div className="activity-header">
                        <h3>Recent Activity</h3>
                        <p>View all</p>
                    </div>
                    <hr></hr>
                    {transactions}
                </div>
            </div>
        </main>
    )
}