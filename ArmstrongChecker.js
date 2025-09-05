import React, { useState } from 'react';

function ArmstrongChecker() {
  const [number, setNumber] = useState('');
  const [isArmstrong, setIsArmstrong] = useState(null);

  const checkArmstrong = () => {
    const num = parseInt(number);

    if (isNaN(num) || num < 0) {
      setIsArmstrong(null); // Reset if input is invalid
      return;
    }

    const numStr = num.toString();
    const numDigits = numStr.length;
    let sum = 0;

    for (let i = 0; i < numDigits; i++) {
      const digit = parseInt(numStr[i]);
      sum += Math.pow(digit, numDigits);
    }

    setIsArmstrong(sum === num);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🔢 Armstrong Number Checker</h2>
      
      <div style={styles.inputGroup}>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter a number"
          style={styles.input}
        />
        <button onClick={checkArmstrong} style={styles.button}>
          Check
        </button>
      </div>

      {isArmstrong !== null && (
        <p style={isArmstrong ? styles.resultYes : styles.resultNo}>
          {number} is {isArmstrong ? 'an Armstrong number ✅' : 'not an Armstrong number ❌'}.
        </p>
      )}
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    textAlign: 'center',
    padding: '40px',
    background: 'linear-gradient(135deg, #74ebd5, #ACB6E5)',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  heading: {
    color: '#222',
    marginBottom: '20px',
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
    width: '200px',
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  resultYes: {
    color: 'green',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  resultNo: {
    color: 'red',
    fontSize: '18px',
    fontWeight: 'bold',
  },
};

export default ArmstrongChecker;
