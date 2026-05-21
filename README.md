# DMIT2015 Winter 2025 Term assignments

## Backend Documentation
I decided to go with the Spring Boot backend option, it was what was covered in class and I just decided it would be the easiest to go with. Furthermore I used the H2 in-memory database. 

### How to deploy
To deploy, simply navigate to the following directory path Payroll/src/main/java/bills/BillApplication.java and run the main method of this file.

### Define REST API endpoints
The defined REST API end points are found in the BillsDtoHttpRequest.http file.
```
### Get all BillDtos
GET http://localhost:8080/restapi/BillDtos

### Get a single BillDto with an id of 1
GET http://localhost:8080/restapi/BillDtos/1

### POST a new BillDto with valid data
POST http://localhost:8080/restapi/BillDtos
Content-Type: application/json

{
  "payeeName": "Me",
  "paymentDue": "2025-04-15",
  "paid": false,
  "paymentAmount": 250.0
}

### Get a single BillDto with an id of 3
GET http://localhost:8080/restapi/BillDtos/3

### Update BillDto with an id of 3 with valid data
PUT http://localhost:8080/restapi/BillDtos/3
Content-Type: application/json

{
  "billId": 3,
  "payeeName": "NotMe",
  "paymentDue": "2025-05-01",
  "paid": true,
  "paymentAmount": 672.0
}

### Delete a BillDto with an id of 3
DELETE http://localhost:8080/restapi/BillDtos/3
```


## Frontend Documentation
For the frontend framework I decided to go with React since I'm familiar enough with it and it comfortably works with the project backend via fetch requests.

### What is the method you used to call a REST API when the page/view is initialized?
useEffect is used here to call the API with a fetch request when the component loads
```
useEffect(() => {
        // fetch from the endpoint
        fetch('http://localhost:8080/restapi/BillDtos')
            .then(response => response.json())
            .then(data => setBills(data))
            .catch(error => console.error('Error fetching bills:', error));
    }, []);
```

### What is the code you used to fetch all items from your REST API?
Similarly I use the fetch request to GET the BillsDto endpoint
```
fetch('http://localhost:8080/restapi/BillDtos')
    .then(response => response.json())
    .then(data => setBills(data));
```

### What is the code you used to display all items returned from your REST API?
I use .map array method to loop through the array and inserts the data into the table row
```
<tbody>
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
```

### What is the code you used to render a data entry form for a new item?
The form fields will accept data and save and render the data with the help of the handleSubmit function 
```
<form onSubmit={handleSubmit}>
  <input type="text" value={payeeName} onChange={(e) => setPayeeName(e.target.value)} required />
  <input type="date" value={paymentDue} onChange={(e) => setPaymentDue(e.target.value)} required />
  <input type="number" value={paymentAmount} onChange={(e) => setPaymentAmount(e.target.value)} required />
  <input type="checkbox" checked={paid} onChange={(e) => setPaid(e.target.checked)} />
  <button type="submit">Save</button>
</form>
```

### What is the code you used to handle the submit request from the data entry form?
I created a handleSubmit function that will POST the input data to the database 
```
const handleSubmit = (e) => {
  e.preventDefault();
  const newBill = { payeeName, paymentDue, paymentAmount: parseFloat(paymentAmount), paid };

  fetch('http://localhost:8080/restapi/BillDtos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBill),
  })
    .then(response => response.json())
    .then(() => navigate('/'))
    .catch(error => console.error('Error:', error));
};
```
### What is the code you used to render a form to allow the user to find an existing item?
This input field takes the billId and then utilizes the handleSearch function 
```
<div>
  <input type="number" value={billId} onChange={(e) => setBillId(e.target.value)} />
  <button onClick={handleSearch}>Search</button>
</div>
```

### What is the code you used to handle the submit request to find an item?
searches based off the id at the very end of the endpoint url based on user input
```
const handleSearch = () => {
  fetch(`http://localhost:8080/restapi/BillDtos/${billId}`)
    .then(res => res.json())
    .then(data => setBill(data))
    .catch(err => console.error('Error finding bill:', err));
};
```

### What is the code you used to render the items returned?
If a bill was found this form renders the data into editable fields that will then update through the help of the handleUpdate function
```
{bill && (
  <form onSubmit={handleUpdate}>
    <input name="payeeName" value={bill.payeeName} onChange={handleChange} />
    <input name="paymentDue" type="date" value={bill.paymentDue} onChange={handleChange} />
    <input name="paymentAmount" type="number" value={bill.paymentAmount} onChange={handleChange} />
    <input name="paid" type="checkbox" checked={bill.paid} onChange={handleChange} />
    <button type="submit">Update</button>
  </form>
)}
```

### What is the code you used to handle submit request to update an existing item?
This function uses the PUT method to update the the specifc bill in the database 
```
const handleUpdate = (e) => {
  e.preventDefault();
  fetch(`http://localhost:8080/restapi/BillDtos/${bill.billId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bill),
  })
    .then(res => res.json())
    .then(() => alert('Bill updated successfully!'))
    .catch(err => console.error('Error updating bill:', err));
};
```

## Instructions
This is being ran on the Ubuntu Linux VM not a Windows machine.

You will have to make sure all the npm packages are installed you can do this by simily running npm -i from the terminal

To run the app you'll want to navigate to Payroll/bill-frontend and run the npm start command in the terminal

This will start the project in your browser on http://localhost:3000

