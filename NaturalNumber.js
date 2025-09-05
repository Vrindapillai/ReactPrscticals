import React from 'react';

function NaturalNumbers({ count }) {
  const numbers = [];
  for (let i = 1; i <= count; i++) {
    numbers.push(i);
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔢 Natural Numbers up to {count}</h2>
        <div style={styles.grid}>
          {numbers.map((number) => (
            <div key={number} style={styles.numberBox}>
              {number}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #89f7fe, #66a6ff)',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
  },
  card: {
    background: '#fff',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    textAlign: 'center',
    width: '80%',
    maxWidth: '600px',
  },
  title: {
    marginBottom: '20px',
    color: '#2c3e50',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(60px, 1fr))',
    gap: '10px',
  },
  numberBox: {
    background: '#2c3e50',
    color: 'white',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '16px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s',
    cursor: 'pointer',
  },
};

export default NaturalNumbers;
