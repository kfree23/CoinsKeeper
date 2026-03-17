import './Modal.css';

export default function Modal({ title, name, submitText }) {
    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h3>{title}</h3>
                    <button className="modal-close">✕</button>
                </div>

                <div className="modal-body">
                    <div className="form-field">
                        <label>{name}</label>
                        <input type="text" placeholder="e.g. Japan Trip" />
                    </div>

                    <div className="form-field">
                        <label>Target Amount</label>
                        <input type="number" placeholder="$0.00" />
                    </div>

                    <div className="form-field">
                        <label>Color</label>
                        <input type="color" />
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="modal-cancel">Cancel</button>
                    <button className="modal-submit">{submitText}</button>
                </div>
            </div>
        </div>
    )
}
