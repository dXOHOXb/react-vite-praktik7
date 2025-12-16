// File: src/App.js
import React from 'react';
import './App.css';
import BasicFetchingDemo from './components/BasicFetchingDemo.jsx';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo.jsx';
import CRUDOperationsDemo from './components/CRUDOperationsDemo.jsx';

function App() {
  return (
    <div className="App">
      <h1>Praktik Data Fetching - Pertemuan 7</h1>
      <p>Integrasi React dengan RESTful API</p>

      <BasicFetchingDemo />
      <AdvancedFetchingDemo />
      <CRUDOperationsDemo />
    </div>
  );
}

export default App;