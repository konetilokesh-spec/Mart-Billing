import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import BillForm from './components/BillForm';
import BillDisplay from './components/BillDisplay';
import CustomerList from './components/CustomerList';  // New component
import Home from './components/Home';  // New component

function App() {
  const [bill, setBill] = React.useState(null);

  const handleBillGenerated = (newBill) => {
    setBill(newBill);
  };

  return (
    <Router>
      <div className="App" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #00BCD4, #2196F3)',
        padding: '20px',
        color: '#333',
      }}>
        {/* Navigation buttons on top-left */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          display: 'flex',
          flexDirection: 'column',  // Stacked vertically
          gap: '10px',
        }}>
          <Link to="/" style={{ padding: '8px 16px', backgroundColor: '#4CAF50', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Home</Link>
          <Link to="/customer-list" style={{ padding: '8px 16px', backgroundColor: '#2196F3', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Customer List</Link>
          <Link to="/bill-page" style={{ padding: '8px 16px', backgroundColor: '#FFC107', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Bill Page</Link>
        </div>

        <div style={{ maxWidth: '600px', width: '100%' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/customer-list" element={<CustomerList />} />
            <Route path="/bill-page" element={
              <>
                <h1 style={{ color: '#FFC107', textAlign: 'left' }}>Hotel Bill Generator</h1>
                <BillForm onBillGenerated={handleBillGenerated} />
                {bill && <BillDisplay bill={bill} />}
              </>
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
