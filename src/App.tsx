import { useState } from 'react';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="container">
      <TitleBar />
      <div className="main-layout">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <div className="content-area">
          {currentPage === 'home' && (
            <div className="recorder-view">
              <h1>Welcome to Glass App</h1>
              <p>Your glassmorphism-styled template.</p>
              <div className="card glass-panel">
                <h2>Dashboard</h2>
                <p>Ready to build.</p>
              </div>
            </div>
          )}
          {currentPage === 'about' && (
            <div className="recorder-view">
              <h1>About</h1>
              <p>This is a Tauri + React + Vite template.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
