import './MonthlyBills.css'

export default function MonthlyBills() {
    return (
        <main className="main-content">
            <div className="main-header">
                <div className="main-header-left">
                    <h1>Fixed Expenses</h1>
                    <p>Manage your rent, bills, and monthly subscriptions.</p>
                </div>
            </div>

            <div className="add-entry-main-billing">
                <div className='new-entry-card'>
                    <div className='new-entry-header'>
                        <h4>Add Recurring Bill</h4>
                        <p>Add things you know you pay for every month.</p>
                    </div>

                    <form className="entry-form">
                        <div className="form-group-container">
                            <div className="form-field">
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" name="name" placeholder='e.g. Netflix, Gym, Rent'/>
                            </div>

                            <div className='form-field'>
                                <label htmlFor='category'>Category</label>
                                <select id='category' name='category'
                                    defaultValue="">
                                    <option value="" disabled >Select Category</option>
                                    <option value='entertainment'>Entertainment</option>
                                    <option value='utilities'>Utilities</option>
                                    <option value='housing'>Housing</option>
                                    <option value='health'>Health</option>
                                    <option value='other'>Other</option> 
                                </select>
                            </div>

                            <div className="form-field">
                                <label htmlFor="amount">Amount
                                </label>
                                <input type="number" id="amount" name="amount" placeholder='$0.00'/>
                            </div>

                            <div className="form-field">
                                <label htmlFor="billing-day">Billing Day
                                </label>
                                <input type="text" id="billing-day" name="billing-day" placeholder='1-31'/>
                            </div>
                        </div>

                        <div className='form-submit'>
                            <button>Add to List</button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    )
}