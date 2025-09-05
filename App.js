import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { TbNumbers } from "react-icons/tb";
import { RiNumbersFill } from "react-icons/ri";
import { IoMdTrophy } from "react-icons/io";
import { FaBowlingBall } from "react-icons/fa";
import { FaDivide } from "react-icons/fa6";

// Import your components
import ArmstrongChecker from "./components/ArmstrongChecker";
import NaturalNumbers from "./components/NaturalNumber";
import FactorialCalculator from "./components/FactorialCalculator";
import GreatestOfThreeNumbers from "./components/GreatestOfThreeNumbers";
import InterviewQuestion from "./components/InterviewQuestion";

// Sidebar Navigation Component
const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="logo">⚡React Practicals </h2>
      <nav>
        <Link to="/">🏠 Dashboard</Link>
        <Link to="/armstrong-checker">🔢 Armstrong Numbers</Link>
        <Link to="/natural-numbers">📊 Natural Numbers</Link>
        <Link to="/factorial-calculator">✖ Factorial</Link>
        <Link to="/greatest-of-three">🏆 Greatest</Link>
        <Link to="/ball-box-game">🎮 Ball Box Game</Link>
      </nav>
    </aside>
  );
};

// Home/Landing Page Component
const HomePage = () => {
  const components = [
    {
      name: "Armstrong Checker",
      path: "/armstrong-checker",
      description: "Check if a number is an Armstrong number",
      icon: <TbNumbers />,
    },
    {
      name: "Natural Numbers",
      path: "/natural-numbers",
      description: "Display first N natural numbers",
      icon: <RiNumbersFill />,
    },
    {
      name: "Factorial Calculator",
      path: "/factorial-calculator",
      description: "Calculate factorial of a number",
      icon: <FaDivide />,
    },
    {
      name: "Greatest of Three",
      path: "/greatest-of-three",
      description: "Find the greatest among three numbers",
      icon: <IoMdTrophy />,
    },
    {
      name: "Ball Box Game",
      path: "/ball-box-game",
      description: "Play with logic and values",
      icon: <FaBowlingBall />,
    },
  ];

  return (
    <div className="page">
      <header className="page-header">
        <h1>🚀React practicals</h1>
        <p>Select a component card to test functionality</p>
      </header>

      <div className="card-grid">
        {components.map((component, index) => (
          <Link key={index} to={component.path} className="card">
            <div className="icon">{component.icon}</div>
            <h3>{component.name}</h3>
            <p>{component.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

// Page Wrapper Component
const PageWrapper = ({ children, title }) => {
  return (
    <div className="page">
      <header className="page-header">
        <Link to="/" className="back-link">
          ← Back to Dashboard
        </Link>
        <h2>{title}</h2>
      </header>
      <div className="content-box">{children}</div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />

        <main className="main">
          <Routes>
            {/* Home/Dashboard Route */}
            <Route path="/" element={<HomePage />} />

            {/* Component Routes */}
            <Route
              path="/armstrong-checker"
              element={
                <PageWrapper title="Armstrong Checker">
                  <ArmstrongChecker />
                </PageWrapper>
              }
            />

            <Route
              path="/natural-numbers"
              element={
                <PageWrapper title="Natural Numbers">
                  <NaturalNumbers count={10} />
                </PageWrapper>
              }
            />

            <Route
              path="/factorial-calculator"
              element={
                <PageWrapper title="Factorial Calculator">
                  <FactorialCalculator />
                </PageWrapper>
              }
            />

            <Route
              path="/greatest-of-three"
              element={
                <PageWrapper title="Greatest of Three Numbers">
                  <GreatestOfThreeNumbers />
                </PageWrapper>
              }
            />

            <Route
              path="/ball-box-game"
              element={
                <PageWrapper title="Ball Box Game">
                  <InterviewQuestion />
                </PageWrapper>
              }
            />

            {/* Catch-all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
