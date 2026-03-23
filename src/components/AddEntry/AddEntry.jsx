import React from 'react';
import './AddEntry.css';
import { GiWallet } from "react-icons/gi";
// import recentEntryData from "../../data/recentEntryData"

export default function AddEntry({ transactions, setTransactions }) {

    const [entry, setEntry] = React.useState("expense");
    const [amount, setAmount] = React.useState('');
    const [category, setCategory] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [date, setDate] = React.useState(new Date().toISOString().split("T")[0]);
    const [paymentMethod, setPaymentMethod] = React.useState('');

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Submitted!", { entry, amount, category, description, paymentMethod, date });

        setTransactions(prev => [
            ...prev,
            {
                id: Date.now(),
                type: entry,
                amount: amount,
                category: category,
                description: description,
                paymentMethod: paymentMethod,
                date: date
            }
        ])

        setAmount('');
        setCategory('');
        setDescription('');
        setDate(new Date().toISOString().split("T")[0])
        setPaymentMethod('')
        setEntry('expense')
    }


    function capitalizeLetters(str) {
        return str
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')
    }

    const recentEntries = transactions.slice(-5).reverse().map((transaction, index) => {
        return (
            <React.Fragment key={transaction.id}>
                <div className='transaction-styles'>
                    <p className="transaction-name">{capitalizeLetters(transaction.description)}</p>
                    <p className="transaction-amount"
                        style={{ color: transaction.type === "income" ? "#009966" : "#E63757" }}>
                        {transaction.type === "income" ? "+" : "-"}
                        {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD'
                        }).format(Math.abs(transaction.amount))}
                    </p>
                </div>
                {index < transactions.length - 1 && <hr />}
            </React.Fragment>
        )
    })

    return (


        <main className='main-content'>
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Add Transaction</h1>
                    <p>Manually log your expenses to stay on track.</p>
                </div>
            </div>

            <div className='add-entry-main'>
                <div className='new-entry-card'>
                    <div className='new-entry-header'>
                        <h4>New Entry</h4>
                        <p>Enter the details of your transaction below.</p>
                    </div>

                    <form className='entry-form' onSubmit={handleSubmit}>

                        <div className='form-buttons'>
                            <button type='button' className={entry === "expense" ? "shared-styles-btn active-expense" : "shared-styles-btn inactive"}
                                onClick={() => setEntry("expense")}
                            >Expense</button>
                            <button type='button' className={entry === "income" ? "shared-styles-btn active-income" : "shared-styles-btn inactive"}
                                onClick={() => setEntry("income")}
                            >Income</button>
                        </div>


                        <div className='form-group-container'>
                            <div className='form-field'>
                                <label htmlFor='amount'>Amount</label>
                                <input
                                    type='number'
                                    id='amount'
                                    name='amount'
                                    placeholder='$0.00'
                                    value={amount}
                                    onChange={(event) => setAmount(event.target.value)}
                                />
                            </div>

                            <div className='form-field'>
                                <label htmlFor='category'>Category</label>
                                <select
                                    id='category'
                                    name='category'
                                    value={category}
                                    onChange={(event) => setCategory(event.target.value)}
                                >
                                    <option value="" disabled >Select Category</option>
                                    <option value='food'>Food and Dining</option>
                                    <option value='transportation'>Transportation</option>
                                    <option value='housing'>Housing</option>
                                    <option value='entertainment'>Entertainment</option>
                                    <option value='shopping'>Shopping</option>
                                    <option value='utilities'>Utilities</option>
                                    <option value='income'>Income / Salary</option>
                                    <option value='other'>Other</option>
                                </select>
                            </div>





                            <div className='form-field full-width'>
                                <label htmlFor='description'>Description</label>
                                <input
                                    type='text'
                                    id='description'
                                    name='description'
                                    className='description-input'
                                    placeholder='e.g. Weekly Groceries, Monthly Rent...'
                                    value={description}
                                    onChange={(event) => setDescription(event.target.value)}
                                />
                            </div>





                            <div className='form-field'>
                                <label htmlFor='date'>Date</label>
                                <input
                                    type='date'
                                    id='date'
                                    name='date'
                                    value={date}
                                    onChange={(event) => setDate(event.target.value)}
                                />
                            </div>

                            <div className='form-field'>
                                <label htmlFor='payment-method'>Payment Method</label>
                                <select
                                    id='payment'
                                    name='payment'
                                    value={paymentMethod}
                                    onChange={(event) => setPaymentMethod(event.target.value)}
                                >
                                    <option value="debit">Debit Card</option>
                                    <option value="credit">Credit Card</option>
                                    <option value="cash">Cash</option>
                                    <option value="bank">Bank Transfer</option>
                                </select>
                            </div>




                        </div>

                        <div className='form-submit'>
                            <button>Save Transaction</button>
                        </div>
                    </form>
                </div>

                <div className='entry'>
                    <div className='quick-tip'>
                        <div className='tip-heading'>
                            <GiWallet className='tip-logo' /><h3>Quick Tip</h3>
                        </div>
                        <p>Logging expenses as they happen helps you stay aware of your spending habits. Try to add your transactions immediately after making a purchase!</p>
                    </div>


                    
                    <div className='recent-entries'>
                        <h3>Recent Entries</h3>
                        {transactions.length > 0 ? recentEntries : <p className='empty-message'>No entries yet</p>}
                        <p>View Full History</p>
                    </div>
                </div>




            </div>
        </main>
    )
}