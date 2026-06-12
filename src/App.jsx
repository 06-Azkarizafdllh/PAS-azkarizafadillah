import React, { useContext } from 'react';
import { UserProvider, UserContext } from './UserContext';
import Navbar from './Component/Navbar';
import UserCard from './Component/UserCard';
import Footer from './Component/Footer';

const MainContent = () => {
  const { filteredUsers, loading } = useContext(UserContext);

  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '30px',
    paddingBottom: '80px', 
    backgroundColor: '#f5f6fa',
    minHeight: '85vh',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  };

  const messageStyle = {
    color: '#7f8c8d',
    fontSize: '18px',
    marginTop: '50px'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <p style={messageStyle}>Sedang memuat data user...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {filteredUsers.length > 0 ? (
        filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
      ) : (
        <p style={messageStyle}>User tidak ditemukan.</p>
      )}
    </div>
  );
};

const App = () => {
  return (
    <UserProvider>
      <div style={{ margin: 0, padding: 0, boxSizing: 'border-box' }}>
        <Navbar />
        <MainContent />
        <Footer />
      </div>
    </UserProvider>
  );
};

export default App;