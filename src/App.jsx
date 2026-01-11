import { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Header from './components/Header';
import PlayerForm from './components/PlayerForm';
import Dashboard from './components/Dashboard';
import MatchScheduler from './components/MatchScheduler';
import PlayerRanking from './components/PlayerRanking';
import AdminDashboard from './components/AdminDashboard';
import PlayerDashboard from './components/PlayerDashboard';

function App() {
  const [user, setUser] = useState(null); // null = not logged in
  const [activeTab, setActiveTab] = useState('dashboard');
  const [players, setPlayers] = useState([
    {
      id: 1,
      name: 'Amine Benali',
      age: 19,
      position: 'Milieu Offensif',
      height: 176,
      weight: 68,
      experience: 2,
      club: 'Académie Mohammed VI',
      nationality: 'Maroc',
      score: 84,
      status: 'approved',
      stats: {
        speed: 88,
        technique: 86,
        physical: 78,
        tactical: 82,
        mental: 80
      }
    },
    {
      id: 2,
      name: 'Yassine El Kharraz',
      age: 21,
      position: 'Attaquant',
      height: 182,
      weight: 75,
      experience: 3,
      club: 'Raja Casablanca U23',
      nationality: 'Maroc',
      score: 81,
      status: 'approved',
      stats: {
        speed: 85,
        technique: 79,
        physical: 83,
        tactical: 78,
        mental: 76
      }
    },
    {
      id: 3,
      name: 'Mehdi Zahiri',
      age: 18,
      position: 'Défenseur Central',
      height: 186,
      weight: 77,
      experience: 1,
      club: 'Wydad Casablanca U21',
      nationality: 'Maroc',
      score: 79,
      status: 'pending',
      stats: {
        speed: 75,
        technique: 76,
        physical: 85,
        tactical: 81,
        mental: 82
      }
    }
  ]);
  const [matches, setMatches] = useState([
    {
      id: 1,
      date: '2026-01-15',
      time: '16:00',
      location: 'Stade Mohammed V, Casablanca',
      status: 'Planifié'
    },
    {
      id: 2,
      date: '2026-01-20',
      time: '18:00',
      location: 'Complexe Sportif Prince Moulay Abdellah, Rabat',
      status: 'Planifié'
    }
  ]);

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === 'admin') {
      setActiveTab('admin-dashboard');
    } else {
      setActiveTab('player-dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  const addPlayer = (player) => {
    const newPlayer = {
      ...player,
      id: players.length + 1,
      score: Math.floor(Math.random() * 30) + 70,
      status: 'pending', // New players need admin approval
      stats: {
        speed: Math.floor(Math.random() * 30) + 70,
        technique: Math.floor(Math.random() * 30) + 70,
        physical: Math.floor(Math.random() * 30) + 70,
        tactical: Math.floor(Math.random() * 30) + 70,
        mental: Math.floor(Math.random() * 30) + 70
      }
    };
    setPlayers([...players, newPlayer]);
    setActiveTab('dashboard');
  };

  const addMatch = (match) => {
    const newMatch = {
      ...match,
      id: matches.length + 1,
      status: 'Planifié'
    };
    setMatches([...matches, newMatch]);
  };

  // If not logged in, show login page
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Admin view
  if (user.role === 'admin') {
    return (
      <div className="app">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userRole="admin"
        />

        <main className="main-content">
          <div className="container">
            {activeTab === 'admin-dashboard' && (
              <AdminDashboard
                players={players}
                matches={matches}
                onAddMatch={addMatch}
                user={user}
                onLogout={handleLogout}
              />
            )}

            {activeTab === 'matches' && (
              <MatchScheduler matches={matches} onAddMatch={addMatch} players={players} />
            )}

            {activeTab === 'classement' && (
              <PlayerRanking players={players.filter(p => p.status === 'approved')} />
            )}
          </div>
        </main>
      </div>
    );
  }

  // Player view
  return (
    <div className="app">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole="player"
      />

      <main className="main-content">
        <div className="container">
          {activeTab === 'player-dashboard' && (
            <PlayerDashboard user={user} onLogout={handleLogout} />
          )}

          {activeTab === 'inscription' && (
            <PlayerForm onSubmit={addPlayer} />
          )}

          {activeTab === 'classement' && (
            <PlayerRanking players={players.filter(p => p.status === 'approved')} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
