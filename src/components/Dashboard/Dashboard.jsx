import React from "react";
import sampleData from "../../data/sampleData";
import { transactionData } from "../../data/transactionData";
import Chart from "./Chart"
import "./Dashboard.css"
import { IoIosAddCircleOutline } from "react-icons/io";
import { NavLink } from "react-router-dom";



export default function Dashboard({ transactions }) {

    const categoryEmojis = {
        food: "🍔",
        transportation: "🚗",
        housing: "🏠",
        entertainment: "🎬",
        shopping: "🛍️",
        utilities: "💡",
        income: "💰",
        other: "📦"
    };

    function capitalizeLetters(str) {
        return str
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Calculations
    const incomeTransactions = transactions.filter(transaction => transaction.type === "income");
    const expenseTransactions = transactions.filter(transaction => transaction.type === "expense");
    const totalIncome = incomeTransactions.reduce((sum, transaction) =>  sum + Number(transaction.amount), 0);
    const totalExpense = expenseTransactions.reduce((sum, transaction) => sum + Number(transaction.amount), 0);
    const totalBalance = totalIncome - totalExpense;
    const monthlyExpenses = transactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        return transaction.type === "expense" && currentMonth === transactionDate.getMonth() && currentYear === transactionDate.getFullYear()
    })
    const monthlySpending = monthlyExpenses.reduce((sum, transaction) => sum + Number(transaction.amount), 0);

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
                    <h1>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(data.id === 1 ? totalBalance : data.id === 2 ? monthlySpending : 0)}</h1>
                </div>
            </div>
        )
    })

    const transactionElement = transactions.slice(-5).reverse().map((transaction, index) => {
        return (
            <React.Fragment key={transaction.id}>
                <div className="transaction-styles">
                    <p className="emoji">{categoryEmojis[transaction.category]}</p>
                    <div className="transaction-container">
                        <p className="transaction-name">{capitalizeLetters(transaction.description)}</p>
                        <p className="transaction-category">{capitalizeLetters(transaction.category)}</p>
                    </div>
                    <div className="transaction-amount-date">
                        <p className="transaction-amount"
                            style={{ color: transaction.type === "income" ? "#009966" : "#E63757" }}
                        >{transaction.type === "income" ? "+" : "-"}
                            {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: 'USD'
                            }).format(Math.abs(transaction.amount))}</p>
                        <p className="transaction-date">{transaction.date}</p>
                    </div>
                </div>
                {index < transactions.length - 1 && <hr />}

            </React.Fragment>
        )
    })

    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Overview</h1>
                    <p>Here's whats happening with your money today.</p>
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
                    {transactionElement}
                </div>
            </div>
        </main>
    )
}