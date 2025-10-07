import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentCustomers = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/recent-customers/');
        setCustomers(response.data);
      } catch (error) {
        console.error('Error fetching customers', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentCustomers();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ marginTop: '50px' }}>
      <h1 style={{ color: '#FFC107', textAlign: 'left' }}>Customers from Last 1 Hour</h1>
      {customers.length > 0 ? (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {customers.map((customer) => (
            <li key={customer.id} style={{ marginBottom: '10px', border: '1px solid #ccc', padding: '10px', borderRadius: '4px' }}>
              <p><strong>Phone:</strong> {customer.phone}</p>
              <p><strong>Points:</strong> {customer.points}</p>
              <p><strong>Created At:</strong> {new Date(customer.created_at).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No customers in the last hour.</p>
      )}
    </div>
  );
};

export default CustomerList;
