import React from 'react';
import Header from './components/Header';
import PatientsPage from './components/PatientsPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <PatientsPage />
      </main>
    </div>
  );
}

export default App;