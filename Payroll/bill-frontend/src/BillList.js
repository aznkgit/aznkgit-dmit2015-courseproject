import React, { useEffect, useState } from 'react';

// List all the bills in the endpoint
function BillList() {
    const [bills, setBills] = useState([]); // Declare the state for holding the bills data

    useEffect(() => {
        // fetch from the endpoint
        fetch('http://localhost:8080/restapi/BillDtos')
            .then(response => response.json())
            .then(data => setBills(data))
            .catch(error => console.error('Error fetching bills:', error));
    }, []);

    return (
        <div>
            <h2>Bills Display View</h2>
            <table border="1" cellPadding="8">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Payee Name</th>
                    <th>Payment Due</th>
                    <th>Amount Owed</th>
                    <th>Paid</th>
                </tr>
                </thead>
                <tbody>
                {/*Loops through the bills array */}
                {bills.map(bill => (
                    <tr key={bill.billId}>
                        <td>{bill.billId}</td>
                        <td>{bill.payeeName}</td>
                        <td>{bill.paymentDue}</td>
                        <td>{bill.paymentAmount}</td>
                        <td>{bill.paid ? 'Yes' : 'No'}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default BillList;
