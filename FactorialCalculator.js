import React, { useState } from 'react';

function FactorialCalculator() {
  const [number, setNumber] = useState('');
  const [factorialResult, setFactorialResult] = useState(null);

  // Factorial function (iterative)
  const calculateFactorial = (n) => {
    if (n < 0) {
      return "❌ Factorial is not defined for negative numbers.";
    }
    if (n === 0 || n === 1) {
      return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const handleCalculate = () => {
    const num = parseInt(number);
    if (!isNaN(num)) {
      setFactorialResult(calculateFactorial(num));
    } else {
      setFactorialResult("⚠️ Please enter a valid number.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🧮 Factorial Calculator</h1>

        <div style={styles.inputGroup}>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="Enter a number"
            style={styles.input}
          />
          <button onClick={handleCalculate} style={styles.button}>
            Calculate
          </button>
        </div>

        {factorialResult !== null && (
          <p style={isNaN(factorialResult) ? styles.error : styles.result}>
            Factorial: {factorialResult}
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
    background: 'linear-gradient(135deg, #f9d423, #ff4e50)',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    background: '#fff',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    textAlign: 'center',
    width: '350px',
  },
  title: {
    marginBottom: '20px',
    color: '#2c3e50',
  },
  inputGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    width: '150px',
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s',
  },
  result: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'green',
  },
  error: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: 'red',
  },
};

export default FactorialCalculator;
