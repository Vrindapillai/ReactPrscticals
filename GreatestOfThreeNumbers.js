import React, { useState } from 'react';

function GreatestOfThreeNumbers() {
  const [number1, setNumber1] = useState('');
  const [number2, setNumber2] = useState('');
  const [number3, setNumber3] = useState('');
  const [greatest, setGreatest] = useState(null);

  const checkGreatest = () => {
    const num1 = parseInt(number1);
    const num2 = parseInt(number2);
    const num3 = parseInt(number3);

    if (isNaN(num1) || num1 < 0 || isNaN(num2) || num2 < 0 || isNaN(num3) || num3 < 0) {
      setGreatest("⚠️ Please enter valid positive numbers.");
      return;
    }

    if (num1 > num2 && num1 > num3) {
      setGreatest(`✅ Greatest number is: ${num1}`);
    } else if (num2 > num1 && num2 > num3) {
      setGreatest(`✅ Greatest number is: ${num2}`);
    } else if (num3 > num1 && num3 > num2) {
      setGreatest(`✅ Greatest number is: ${num3}`);
    } else {
      setGreatest("ℹ️ All numbers are equal");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔢 Greatest of Three Numbers</h2>

        <div style={styles.inputGroup}>
          <input
            type="number"
            value={number1}
            onChange={(e) => setNumber1(e.target.value)}
            placeholder="Enter number 1"
            style={styles.input}
          />
          <input
            type="number"
            value={number2}
            onChange={(e) => setNumber2(e.target.value)}
            placeholder="Enter number 2"
            style={styles.input}
          />
          <input
            type="number"
            value={number3}
            onChange={(e) => setNumber3(e.target.value)}
            placeholder="Enter number 3"
            style={styles.input}
          />
        </div>

        <button onClick={checkGreatest} style={styles.button}>
          Check Greatest
        </button>

        {greatest && (
          <p style={greatest.includes("✅") ? styles.result : styles.error}>
            {greatest}
          </p>
        )}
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
    background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    background: '#fff',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    textAlign: 'center',
    width: '380px',
  },
  title: {
    marginBottom: '20px',
    color: '#2c3e50',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '20px',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    width: '100%',
  },
  button: {
    padding: '12px',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s',
    width: '100%',
  },
  result: {
    marginTop: '20px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'green',
  },
  error: {
    marginTop: '20px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: 'red',
  },
};

export default GreatestOfThreeNumbers;
