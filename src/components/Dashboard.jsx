import React from 'react';

function Dashboard({ players, matches }) {
    const totalPlayers = players.length;
    const averageScore = players.reduce((acc, p) => acc + p.score, 0) / totalPlayers;
    const upcomingMatches = matches.filter(m => m.status === 'Planifié').length;

    const topPlayers = [...players].sort((a, b) => b.score - a.score).slice(0, 3);

    return (
        <div className="dashboard fade-in">
            <h2 className="section-title">
                Tableau de Bord
            </h2>

            {/* Statistics Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon red">
                            👥
                        </div>
                    </div>
                    <h3 className="stat-value">{totalPlayers}</h3>
                    <p className="stat-label">Joueurs Inscrits</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon green">
                            ⚽
                        </div>
                    </div>
                    <h3 className="stat-value">{upcomingMatches}</h3>
                    <p className="stat-label">Matchs Planifiés</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon gold">
                            📊
                        </div>
                    </div>
                    <h3 className="stat-value">{averageScore.toFixed(1)}</h3>
                    <p className="stat-label">Score Moyen</p>
                </div>
            </div>

            {/* Top Players */}
            <div className="mt-4">
                <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
                    Meilleurs Joueurs
                </h3>
                <div className="grid grid-3">
                    {topPlayers.map((player, index) => (
                        <div key={player.id} className="player-card slide-in-right" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="player-header">
                                <div className="player-avatar">
                                    {player.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="player-info">
                                    <h3>{player.name}</h3>
                                    <p>{player.position} • {player.club}</p>
                                </div>
                                <div className="player-score">
                                    <h3 className="score-value">{player.score}</h3>
                                    <p className="score-label">Score</p>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-2">
                                <span className="badge badge-success">{player.position}</span>
                                <span className="badge badge-info">{player.age} ans</span>
                                <span className="badge badge-warning">{player.experience} ans exp.</span>
                            </div>

                            <div className="progress-bar">
                                <div className="progress-item">
                                    <div className="progress-header">
                                        <span className="progress-label">Vitesse</span>
                                        <span className="progress-value">{player.stats.speed}</span>
                                    </div>
                                    <div className="progress-track">
                                        <div className="progress-fill" style={{ width: `${player.stats.speed}%` }}></div>
                                    </div>
                                </div>

                                <div className="progress-item">
                                    <div className="progress-header">
                                        <span className="progress-label">Technique</span>
                                        <span className="progress-value">{player.stats.technique}</span>
                                    </div>
                                    <div className="progress-track">
                                        <div className="progress-fill" style={{ width: `${player.stats.technique}%` }}></div>
                                    </div>
                                </div>

                                <div className="progress-item">
                                    <div className="progress-header">
                                        <span className="progress-label">Physique</span>
                                        <span className="progress-value">{player.stats.physical}</span>
                                    </div>
                                    <div className="progress-track">
                                        <div className="progress-fill" style={{ width: `${player.stats.physical}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Upcoming Matches */}
            <div className="mt-4">
                <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
                    Prochains Matchs
                </h3>
                <div className="grid grid-2">
                    {matches.slice(0, 4).map((match, index) => (
                        <div key={match.id} className="card slide-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="flex-between mb-2">
                                <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>Match #{match.id}</h4>
                                <span className="badge badge-success">{match.status}</span>
                            </div>
                            <div style={{ color: 'var(--text-secondary)' }}>
                                <p style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>📅</span>
                                    <span>{new Date(match.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                </p>
                                <p style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>⏰</span>
                                    <span>{match.time}</span>
                                </p>
                                <p style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>📍</span>
                                    <span>{match.location}</span>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
