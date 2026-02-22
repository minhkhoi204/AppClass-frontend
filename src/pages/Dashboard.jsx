import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const handleLogout = () => {
    // TODO: Implement logout logic
    console.log("Logging out...");
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        import React from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
// ...existing code...
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </header>
      <main className="dashboard-content">
// ...existing code...
      </main>
    </div>
  );
};
      </header>
      <main className="dashboard-content">
        <h2>Welcome!</h2>
        <p>You have successfully logged in.</p>
      </main>
    </div>
  );
};

export default Dashboard;
