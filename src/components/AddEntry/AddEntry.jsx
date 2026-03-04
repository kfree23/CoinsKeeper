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
                <div className='new-entry'>
                    <div className='new-entry-header'>
                        <h4>New Entry</h4>
                        <p>Enter the details of your transaction below.</p>
                    </div>
                </div>
            </div>
        </main>
    )
}