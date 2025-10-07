import React from 'react';

const BillDisplay = ({ bill }) => {
  const dateObj = new Date(bill.generated_at);
  const dayName = dateObj.toLocaleDateString(undefined, { weekday: 'long' });

  return (
    <div style={{
      marginTop: '20px',
      border: '2px solid #9C27B0',
      padding: '15px',
      borderRadius: '8px',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      width: '100%',
      maxWidth: '600px',
      textAlign: 'left'
    }}>
      <h2 style={{ color: '#E91E63' }}>Generated Bill</h2>
      <p><strong style={{ color: '#2196F3' }}>Date:</strong> {dateObj.toLocaleString()}</p>
      <p><strong style={{ color: '#2196F3' }}>Day:</strong> {dayName}</p>
      <p><strong style={{ color: '#2196F3' }}>Guest:</strong> {bill.guest.name}</p>
      {bill.customer && (
        <>
          <p><strong style={{ color: '#2196F3' }}>Phone:</strong> {bill.customer.phone}</p>
          <p><strong style={{ color: '#2196F3' }}>Loyalty Points (after this bill):</strong> {bill.customer.points}</p>
        </>
      )}
      <p><strong style={{ color: '#2196F3' }}>GST Number:</strong> {bill.gst_number || 'Not provided'}</p>
      <p><strong style={{ color: '#2196F3' }}>Items:</strong></p>
      <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
        {bill.services.map((service, index) => (
          <li key={index} style={{ marginBottom: '5px' }}>{service.description}: ₹ {service.cost}</li>
        ))}
      </ul>
      <p><strong style={{ color: '#2196F3' }}>Subtotal:</strong> ₹ {bill.total_amount}</p>
      <p><strong style={{ color: '#2196F3' }}>Discount Applied:</strong> {bill.discount_percentage}%</p>
      <p><strong style={{ color: '#E91E63' }}>Final Amount:</strong> ₹ {bill.final_amount}</p>
    </div>
  );
};

export default BillDisplay;
