import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import BillList from './BillList';
import BillForm from './BillForm';
import EditBillForm from './EditBillForm';
import './index.css';

function App() {
    return (
        <Router>
            <nav style={{ marginBottom: '1rem' }}>
                <Link to="/" style={{ marginRight: '1rem' }}>Bills</Link>
                <Link to="/add" style={{ marginRight: '1rem' }}>Add Bill</Link>
                <Link to="/edit">Edit Bill</Link>
            </nav>

            <Routes>
                <Route path="/" element={<BillList />} />
                <Route path="/add" element={<BillForm />} />
                <Route path="/edit" element={<EditBillForm />} />
            </Routes>
        </Router>
    );
}

export default App;
