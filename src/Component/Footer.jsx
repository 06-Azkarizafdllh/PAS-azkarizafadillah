import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#34495e',
    color: '#bdc3c7',
    textAlign: 'center',
    padding: '15px',
    position: 'fixed',
    left: 0,
    bottom: 0,
    width: '100%',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    fontSize: '14px'
  };

  return (
    <footer style={footerStyle}>
      <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} User Directory App. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;