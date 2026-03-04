import './AddEntry.css';

export default function AddEntry() {
    return (
        <main className='main-content'>
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Add Transaction</h1>
                    <p>Manually log your expenses to stay on track.</p>
                </div>
            </div>

            <div className='add-entry-main'>
                <div className='new-entry form'>
                    <div className='new-entry-header'>
                        <h4>New Entry</h4>
                        <p>Enter the details of your transaction below.</p>
                    </div>

                    <form className='form container'>
                        <div className='form-buttons'>
                            <button>Expense</button>
                            <button>Income</button>
                        </div>

                        <div className='form-amount-category'>
                            <label htmlFor='amount'>Amount</label>
                            <input type='text' id='amount' name='amount' />

                            <label htmlFor='category'>Category</label>
                            <select>
                                <option>Food and Dining</option>
                                <option>Transportation</option>
                                <option>Housing</option>
                                <option>Entertainment</option>
                                <option>Shopping</option>
                                <option>Utilities</option>
                                <option>Income / Salary</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className='form-description'>
                            <label htmlFor='description'>Description</label>
                            <input type='text' id='description' name='description' />
                        </div>

                        <div className='form-date-payment'>
                            <label htmlFor='date'>Date</label>
                            <input type='date' id='date' name='date' />

                            <label htmlFor='payment-method'>Payment Method</label>
                            <select>
                                <option>Debit Card</option>
                                <option>Credit Card</option>
                                <option>Cash</option>
                                <option>Bank Transfer</option>
                            </select>
                        </div>

                        <div className='form-submit'>
                            <button>Save Transaction</button>
                        </div>
                    </form>
                </div>



            </div>
        </main>
    )
}