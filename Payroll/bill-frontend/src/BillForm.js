import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function BillForm() {
    const [payeeName, setPayeeName] = useState('');
    const [paymentDue, setPaymentDue] = useState('');
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paid, setPaid] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const newBill = {
            payeeName,
            paymentDue,
            paymentAmount: parseFloat(paymentAmount),
            paid
        };

        fetch('http://localhost:8080/restapi/BillDtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newBill)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to save bill');
                }
                return response.json();
            })
            .then(() => navigate('/'))
            .catch(error => console.error('Error:', error));
    };

    return (
        <div>
            <h2>Add Bill</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Payee Name:</label>
                    <input
                        type="text"
                        value={payeeName}
                        onChange={(e) => setPayeeName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Payment Due Date:</label>
                    <input
                        type="date"
                        value={paymentDue}
                        onChange={(e) => setPaymentDue(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Payment Amount:</label>
                    <input
                        type="number"
                        step="0.01"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Paid:</label>
                    <input
                        type="checkbox"
                        checked={paid}
                        onChange={(e) => setPaid(e.target.checked)}
                    />
                </div>
                <button type="submit">Save</button>
            </form>
        </div>
    );
}

export default BillForm;
