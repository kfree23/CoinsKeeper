import React from 'react';
import './AddEntry.css';

export default function AddEntry() {

    const [entry, setEntry] = React.useState("expense");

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

                    <form className='entry-form'>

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
                                <input type='number' id='amount' name='amount' placeholder='$0.00' />
                            </div>

                            <div className='form-field'>
                                <label htmlFor='category'>Category</label>
                                <select id='category' name='category'
                                    defaultValue="">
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
                                />
                            </div>





                            <div className='form-field'>
                                <label htmlFor='date'>Date</label>
                                <input type='date' id='date' name='date'
                                    defaultValue={new Date().toISOString().split("T")[0]} />
                            </div>

                            <div className='form-field'>
                                <label htmlFor='payment-method'>Payment Method</label>
                                <select id='payment' name='payment'
                                    defaultValue="">
                                    <option>Debit Card</option>
                                    <option>Credit Card</option>
                                    <option>Cash</option>
                                    <option>Bank Transfer</option>
                                </select>
                            </div>




                        </div>

                        <div className='form-submit'>
                            <button>Save Transaction</button>
                        </div>
                    </form>
                </div>
                
                <div className='entry'>
                    <h3>Quick Tip</h3>
                    <p>Logging expenses as they happen helps you stay aware of your spending habits. Try to add your transactions immediately after making a purchase!</p>
                </div>


            </div>
        </main>
    )
}