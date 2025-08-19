import React from 'react';

export const DebugPage: React.FC = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: 'lightblue', minHeight: '200px' }}>
      <h1 style={{ color: 'black', fontSize: '24px' }}>DEBUG PAGE - EMPLOYEE</h1>
      <p style={{ color: 'black' }}>If you can see this, the routing is working!</p>
      <p style={{ color: 'black' }}>Current time: {new Date().toLocaleString()}</p>
      <div style={{ backgroundColor: 'white', padding: '10px', margin: '10px 0' }}>
        <p>This is a simple test component to verify routing works.</p>
      </div>
    </div>
  );
};