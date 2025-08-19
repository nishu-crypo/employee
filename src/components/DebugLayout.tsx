import React from 'react';

interface DebugLayoutProps {
  children: React.ReactNode;
}

export const DebugLayout: React.FC<DebugLayoutProps> = ({ children }) => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: 'lightgray',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ 
        backgroundColor: 'darkblue', 
        color: 'white', 
        padding: '10px',
        marginBottom: '20px'
      }}>
        <h1>DEBUG LAYOUT - EMPLOYEE SIDE</h1>
        <p>This is a simple layout for testing</p>
      </div>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px',
        minHeight: '400px'
      }}>
        {children}
      </div>
    </div>
  );
};