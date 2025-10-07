import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BillForm = ({ onBillGenerated }) => {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');  // New phone input
  const [items, setItems] = useState([{ description: '', cost: '' }]);
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const calculatedTotal = items.reduce((sum, item) => {
      const cost = parseFloat(item.cost) || 0;
      return sum + cost;
    }, 0);
    setTotalCost(calculatedTotal);
  }, [items]);

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([...items, { description: '', cost: '' }]);
  };

  const removeItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      guest: { name: guestName, check_in: '2025-09-30', check_out: '2025-10-01', room_number: '101' },
      room_charge: 0,
      services: items.filter(item => item.description && item.cost),
      customer: phone ? { phone } : null  // Send phone if provided
    };

    try {
      const response = await axios.post('http://localhost:8000/api/bills/', formData);
      onBillGenerated(response.data);
    } catch (error) {
      console.error('Error generating bill', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    }}>
      <div style={{ marginBottom: '15px', width: '100%', maxWidth: '400px' }}>
        <label style={{ display: 'block', marginBottom: '5px', color: '#9C27B0' }}>Guest Name:</label>
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Enter guest name"
          required
          style={{
            width: '100%',
            padding: '8px',
            border: '1px solid #E91E63',
            borderRadius: '4px',
            ':focus': { borderColor: '#FFC107' }
          }}
        />
      </div>
      <div style={{ marginBottom: '15px', width: '100%', maxWidth: '400px' }}>
        <label style={{ display: 'block', marginBottom: '5px', color: '#9C27B0' }}>Phone Number:</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
          style={{
            width: '100%',
            padding: '8px',
            border: '1px solid #E91E63',
            borderRadius: '4px',
            ':focus': { borderColor: '#FFC107' }
          }}
        />
      </div>
      <div style={{ marginBottom: '15px', width: '100%' }}>
        <label style={{ display: 'block', marginBottom: '5px', color: '#9C27B0' }}>Items Purchased:</label>
        {items.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', width: '100%', maxWidth: '500px' }}>
            <input
              type="text"
              value={item.description}
              onChange={(e) => handleItemChange(index, 'description', e.target.value)}
              placeholder="Item description"
              style={{
                flex: 1,
                padding: '8px',
                border: '1px solid #E91E63',
                borderRadius: '4px',
                marginRight: '10px',
                ':focus': { borderColor: '#FFC107' }
              }}
            />
            <input
              type="number"
              value={item.cost}
              onChange={(e) => handleItemChange(index, 'cost', e.target.value)}
              placeholder="Cost"
              style={{
                width: '100px',
                padding: '8px',
                border: '1px solid #E91E63',
                borderRadius: '4px',
                marginRight: '10px',
                ':focus': { borderColor: '#FFC107' }
              }}
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              style={{
                padding: '8px 12px',
                backgroundColor: '#FF5722',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addItem}
          style={{
            padding: '8px 12px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          Add Item
        </button>
        <p style={{ marginTop: '10px', color: '#FFC107', fontWeight: 'bold' }}>
          Total Cost: ₹ {totalCost.toFixed(2)}
        </p>
      </div>
      <button
        type="submit"
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Generate Bill
      </button>
    </form>
  );
};

export default BillForm;
