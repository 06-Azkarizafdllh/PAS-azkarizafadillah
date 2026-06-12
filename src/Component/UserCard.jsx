import React from 'react';

const UserCard = ({ user }) => {
  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    margin: '15px',
    width: '280px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    borderTop: '5px solid #3498db'
  };

  const nameStyle = {
    margin: '0 0 10px 0',
    color: '#2c3e50',
    fontSize: '20px'
  };

  const textStyle = {
    margin: '5px 0',
    color: '#7f8c8d',
    fontSize: '14px'
  };

  const highlightStyle = {
    fontWeight: 'bold',
    color: '#34495e'
  };

  return (
    <div style={cardStyle}>
      <h3 style={nameStyle}>{user.name}</h3>
      <p style={textStyle}>
        <span style={highlightStyle}>Username:</span> @{user.username}
      </p>
      <p style={textStyle}>
        <span style={highlightStyle}>Email:</span> {user.email}
      </p>
    </div>
  );
};

export default UserCard;