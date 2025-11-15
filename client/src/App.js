import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MortgageCalculator from './pages/MortgageCalculator';
import CompoundCalculator from './pages/CompoundCalculator';
import RetirementCalculator from './pages/RetirementCalculator';
import History from './pages/History';
import './styles.css';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/calculator/mortgage" element={<MortgageCalculator />} />
            <Route path="/calculator/compound" element={<CompoundCalculator />} />
            <Route path="/calculator/retirement" element={<RetirementCalculator />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;
