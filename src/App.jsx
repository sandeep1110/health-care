import React from 'react';
import './styles/App.css';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';

const App = () => {
  return (
    
    <div className="app-container" style={{ display: 'flex' }}>
      <Sidebar />
      <div className="main-content" style={{ flexGrow: 1, padding: '10px', }}>
        <Header />
        <Dashboard />
      </div>
    </div>
    
  );
};

export default App;
