import React, { useContext, useEffect, useRef } from 'react';
import { UserContext } from './UserContext';

const Navbar = () => {
  const { searchQuery, setSearchQuery } = useContext(UserContext);
  const inputRef = useRef(null);


  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
    padding: '15px 30px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  };

  const inputStyle = {
    padding: '8px 12px',
    borderRadius: '4px',
    border: 'none',
    width: '250px',
    fontSize: '14px'
  };

  return (
    <nav style={navStyle}>
      <h2 style={{ margin: 0 }}>User Dashboard</h2>
      <input
        ref={inputRef}
        type="text"
        placeholder="Cari nama atau username..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={inputStyle}
      />
    </nav>
  );
};

export default Navbar;