import React, { useState } from 'react';

function EditBillForm() {
    const [billId, setBillId] = useState('');
    const [bill, setBill] = useState(null);
    const [error, setError] = useState('');

    const handleSearch = () => {
        fetch(`http://localhost:8080/restapi/BillDtos/${billId}`)
            .then(res => {
                if (!res.ok) throw new Error('Bill not found');
                return res.json();
            })
            .then(data => {
                setBill(data);
                setError('');
            })
            .catch(err => {
                setError(err.message);
                setBill(null);
            });
    };

    const handleUpdate = (e) => {
        e.preventDefault();

        fetch(`http://localhost:8080/restapi/BillDtos/${billId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bill),
        })
            .then(res => {
                if (!res.ok) throw new Error('Update failed');
                alert('Bill updated successfully!');
            })
            .catch(err => {
                alert(err.message);
            });
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setBill({
            ...bill,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    return (
        <div>
            <h2>Edit Bill</h2>

            <div>
                <label>Enter Bill ID to Edit:</label>
                <input
                    type="number"
                    value={billId}
                    onChange={(e) => setBillId(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </div>

            {bill && (
                <form onSubmit={handleUpdate}>
                    <div>
                        <label>Payee Name:</label>
                        <input
                            name="payeeName"
                            type="text"
                            value={bill.payeeName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Payment Due Date:</label>
                        <input
                            name="paymentDue"
                            type="date"
                            value={bill.paymentDue}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Payment Amount:</label>
                        <input
                            name="paymentAmount"
                            type="number"
                            step="0.01"
                            value={bill.paymentAmount}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Paid:</label>
                        <input
                            name="paid"
                            type="checkbox"
                            checked={bill.paid}
                            onChange={handleChange}
                        />
                    </div>
                    <button type="submit">Update</button>
                </form>
            )}
        </div>
    );
}

export default EditBillForm;
