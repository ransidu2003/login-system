import React, { useEffect, useState } from 'react';

function Dashboard() {
  const [email, setEmail] = useState('');

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (!storedEmail) {
      window.location.href = '/';
    }
    setEmail(storedEmail);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={styles.title}>🎉 Welcome!</h1>
        <p style={styles.message}>Welcome, {email}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f0f2f5'
  },
  box: {
    background: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  title: {
    color: '#4CAF50',
    marginBottom: '20px'
  },
  message: {
    fontSize: '18px',
    color: '#333'
  }
};

export default Dashboard;