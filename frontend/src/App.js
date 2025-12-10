import React, { useState, useEffect } from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  useNavigate, // To programmatically navigate
} from 'react-router-dom';
import './App.css';

import Navbar from './components/layout/Navbar';
import Dashboard from './views/Dashboard';
import Games from './views/Games';
import Students from './views/Students';
import Teams from './views/Teams';
import Teachers from './views/Teachers';
import Matches from './views/Matches';
import Login from './components/auth/Login'; // Import Login component
import authService from './services/authService'; // Import authService
import TournamentBracket from './components/bracket/TournamentBracket'; // Assuming you want to add this view

// Wrapper for protected routes
const ProtectedRoute = ({ currentUser, onLoginSuccess }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser) {
    return null; // Or a loading spinner
  }

  // The Outlet component renders the matched child route's element
  return (
    <div className="App">
      <div className="App-header">
        <h1>Torneo E-Sport</h1>
      </div>
      <Navbar onLogout={() => onLoginSuccess(null)} currentUser={currentUser} /> {/* Pass currentUser and onLogout */}
      <div className="MainContent">
        <Outlet />
      </div>
    </div>
  );
};

function App() {
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser());

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    // Optionally, if user is null (from logout), redirect to login
    if (!user) {
      router.navigate('/login'); // Use router.navigate for programmatic navigation outside components
    }
  };

  // Define the application's routes using the modern object-based API
  const router = createBrowserRouter([
    {
      path: '/login',
      element: <Login onLoginSuccess={() => handleLoginSuccess(authService.getCurrentUser())} />,
    },
    {
      path: '/',
      element: <ProtectedRoute currentUser={currentUser} onLoginSuccess={handleLoginSuccess} />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: 'games',
          element: <Games />,
        },
        {
          path: 'students',
          element: <Students />,
        },
        {
          path: 'teams',
          element: <Teams />,
        },
        {
          path: 'teachers',
          element: <Teachers />,
        },
        {
          path: 'matches',
          element: <Matches />,
        },
        {
          path: 'bracket', // Route for the bracket view
          element: <TournamentBracket />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
