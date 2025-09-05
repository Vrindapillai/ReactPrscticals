import React from "react";

function InterviewQuestion() {
  const [value, setValue] = React.useState(0);
  const [boxA, setBoxA] = React.useState(0);
  const [boxB, setBoxB] = React.useState(0);
  const [boxC, setBoxC] = React.useState(0);
  const [boxD, setBoxD] = React.useState(0);

  const AutoFiller = () => {
    const a = 2 * value;
    const b = 2 * a;
    const c = 2 * b;
    const d = 2 * c;

    setBoxA(a);
    setBoxB(b);
    setBoxC(c);
    setBoxD(d);
  };

  const choice1Handler = () => {
    setBoxA((prev) => 2 * prev);
    setBoxB((prev) => 2 * prev);
    setBoxC((prev) => 2 * prev);
    setBoxD((prev) => 2 * prev);
  };

  const choice2Handler = () => {
    setBoxD((prevD) => boxA + boxB + boxC + prevD);
    setBoxA(0);
    setBoxB(0);
    setBoxC(0);
  };

  const choice3Handler = () => {
    setBoxB((prev) => prev + boxA + boxC);
    setBoxD((prev) => prev + boxC);
    setBoxA(0);
    setBoxC(0);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎮 Ball Box Game</h2>

      {/* Input Section */}
      <div style={styles.inputSection}>
        <input
          type="number"
          placeholder="Enter initial value"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          style={styles.input}
        />
        <button onClick={AutoFiller} style={styles.mainButton}>
          Fill Boxes
        </button>
      </div>

      {/* Display Boxes */}
      <div style={styles.boxGrid}>
        <div style={{ ...styles.box, background: "violet" }}>
          <h3>Box A</h3>
          <p>{boxA} Violet balls</p>
        </div>
        <div style={{ ...styles.box, background: "orange" }}>
          <h3>Box B</h3>
          <p>{boxB} Orange balls</p>
        </div>
        <div style={{ ...styles.box, background: "green" }}>
          <h3>Box C</h3>
          <p>{boxC} Green balls</p>
        </div>
        <div style={{ ...styles.box, background: "white", color: "black" }}>
          <h3>Box D</h3>
          <p>{boxD} White balls</p>
        </div>
      </div>

      {/* Choice Buttons */}
      <div style={styles.choices}>
        <button onClick={choice1Handler} style={styles.choiceButton}>
          🔄 Double All
        </button>
        <button onClick={choice2Handler} style={styles.choiceButton}>
          📦 Push A+B+C → D
        </button>
        <button onClick={choice3Handler} style={styles.choiceButton}>
          ♻️ Odd → Even
        </button>
      </div>
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    color: "#2c3e50",
  },
  inputSection: {
    marginBottom: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    width: "200px",
  },
  mainButton: {
    padding: "10px 15px",
    backgroundColor: "#2c3e50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  boxGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  box: {
    padding: "20px",
    borderRadius: "12px",
    color: "white",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
    fontWeight: "bold",
    transition: "transform 0.2s",
  },
  choices: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  choiceButton: {
    padding: "12px 18px",
    backgroundColor: "#34495e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default InterviewQuestion;
