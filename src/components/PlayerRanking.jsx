import React, { useState } from 'react';

function PlayerRanking({ players }) {
    const [sortBy, setSortBy] = useState('score');
    const [filterPosition, setFilterPosition] = useState('all');

    const positions = ['all', 'Gardien', 'Défenseur', 'Milieu', 'Attaquant'];

    const filteredPlayers = players.filter(player => {
        if (filterPosition === 'all') return true;
        return player.position.includes(filterPosition);
    });

    const sortedPlayers = [...filteredPlayers].sort((a, b) => {
        switch (sortBy) {
            case 'score':
                return b.score - a.score;
            case 'name':
                return a.name.localeCompare(b.name);
            case 'age':
                return a.age - b.age;
            case 'experience':
                return b.experience - a.experience;
            default:
                return 0;
        }
    });

    const getMedalEmoji = (index) => {
        if (index === 0) return '🥇';
        if (index === 1) return '🥈';
        if (index === 2) return '🥉';
        return `#${index + 1}`;
    };

    const getScoreColor = (score) => {
        if (score >= 90) return 'var(--accent-gold)';
        if (score >= 80) return 'var(--primary-green)';
        if (score >= 70) return 'var(--primary-red)';
        return 'var(--text-muted)';
    };

    return (
        <div className="player-ranking fade-in">
            <h2 className="section-title">
                Classement des Joueurs
            </h2>

            {/* Filters */}
            <div className="card mb-4">
                <div className="grid grid-2">
                    <div className="input-group" style={{ marginBottom: 0 }}>
                        <label htmlFor="sortBy">Trier par</label>
                        <select
                            id="sortBy"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="score">Score (Décroissant)</option>
                            <option value="name">Nom (A-Z)</option>
                            <option value="age">Âge (Croissant)</option>
                            <option value="experience">Expérience (Décroissant)</option>
                        </select>
                    </div>

                    <div className="input-group" style={{ marginBottom: 0 }}>
                        <label htmlFor="filterPosition">Filtrer par poste</label>
                        <select
                            id="filterPosition"
                            value={filterPosition}
                            onChange={(e) => setFilterPosition(e.target.value)}
                        >
                            {positions.map(pos => (
                                <option key={pos} value={pos}>
                                    {pos === 'all' ? 'Tous les postes' : pos}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="stats-grid mb-4">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon gold">
                            🏆
                        </div>
                    </div>
                    <h3 className="stat-value">{sortedPlayers.length}</h3>
                    <p className="stat-label">Joueurs Classés</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon red">
                            ⭐
                        </div>
                    </div>
                    <h3 className="stat-value">
                        {sortedPlayers.length > 0 ? Math.max(...sortedPlayers.map(p => p.score)) : 0}
                    </h3>
                    <p className="stat-label">Meilleur Score</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon green">
                            📊
                        </div>
                    </div>
                    <h3 className="stat-value">
                        {sortedPlayers.length > 0
                            ? (sortedPlayers.reduce((acc, p) => acc + p.score, 0) / sortedPlayers.length).toFixed(1)
                            : 0
                        }
                    </h3>
                    <p className="stat-label">Score Moyen</p>
                </div>
            </div>

            {/* Top 3 Podium */}
            {sortedPlayers.length >= 3 && (
                <div className="mb-4">
                    <h3 style={{
                        fontSize: '1.5rem',
                        color: 'var(--text-primary)',
                        marginBottom: '1.5rem',
                        textAlign: 'center'
                    }}>
                        🏆 Podium des Champions 🏆
                    </h3>
                    <div className="grid grid-3">
                        {/* 2nd Place */}
                        <div className="card slide-in-left" style={{
                            animationDelay: '0.1s',
                            background: 'linear-gradient(135deg, rgba(192, 192, 192, 0.1) 0%, rgba(169, 169, 169, 0.05) 100%)'
                        }}>
                            <div className="flex-center mb-2">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'linear-gradient(135deg, #C0C0C0 0%, #A9A9A9 100%)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2.5rem',
                                    boxShadow: '0 0 30px rgba(192, 192, 192, 0.5)'
                                }}>
                                    🥈
                                </div>
                            </div>
                            <h4 className="text-center" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                                {sortedPlayers[1].name}
                            </h4>
                            <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {sortedPlayers[1].position}
                            </p>
                            <div className="flex-center">
                                <div style={{
                                    background: 'var(--gradient-gold)',
                                    padding: '0.5rem 1.5rem',
                                    borderRadius: '20px',
                                    fontWeight: '800',
                                    fontSize: '1.5rem',
                                    color: 'var(--bg-primary)'
                                }}>
                                    {sortedPlayers[1].score}
                                </div>
                            </div>
                        </div>

                        {/* 1st Place */}
                        <div className="card slide-in-right" style={{
                            animationDelay: '0s',
                            background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(212, 175, 55, 0.1) 100%)',
                            transform: 'scale(1.05)'
                        }}>
                            <div className="flex-center mb-2">
                                <div style={{
                                    width: '100px',
                                    height: '100px',
                                    background: 'var(--gradient-gold)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '3rem',
                                    boxShadow: 'var(--shadow-glow-gold)'
                                }}>
                                    🥇
                                </div>
                            </div>
                            <h4 className="text-center" style={{
                                color: 'var(--text-primary)',
                                marginBottom: '0.5rem',
                                fontSize: '1.2rem',
                                fontWeight: '800'
                            }}>
                                {sortedPlayers[0].name}
                            </h4>
                            <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {sortedPlayers[0].position}
                            </p>
                            <div className="flex-center">
                                <div style={{
                                    background: 'var(--gradient-gold)',
                                    padding: '0.75rem 2rem',
                                    borderRadius: '25px',
                                    fontWeight: '800',
                                    fontSize: '2rem',
                                    color: 'var(--bg-primary)',
                                    boxShadow: 'var(--shadow-glow-gold)'
                                }}>
                                    {sortedPlayers[0].score}
                                </div>
                            </div>
                        </div>

                        {/* 3rd Place */}
                        <div className="card slide-in-left" style={{
                            animationDelay: '0.2s',
                            background: 'linear-gradient(135deg, rgba(205, 127, 50, 0.1) 0%, rgba(184, 115, 51, 0.05) 100%)'
                        }}>
                            <div className="flex-center mb-2">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'linear-gradient(135deg, #CD7F32 0%, #B87333 100%)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2.5rem',
                                    boxShadow: '0 0 30px rgba(205, 127, 50, 0.5)'
                                }}>
                                    🥉
                                </div>
                            </div>
                            <h4 className="text-center" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                                {sortedPlayers[2].name}
                            </h4>
                            <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {sortedPlayers[2].position}
                            </p>
                            <div className="flex-center">
                                <div style={{
                                    background: 'var(--gradient-gold)',
                                    padding: '0.5rem 1.5rem',
                                    borderRadius: '20px',
                                    fontWeight: '800',
                                    fontSize: '1.5rem',
                                    color: 'var(--bg-primary)'
                                }}>
                                    {sortedPlayers[2].score}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Full Ranking Table */}
            <div className="card">
                <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                    Classement Complet
                </h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{
                        width: '100%',
                        borderCollapse: 'separate',
                        borderSpacing: '0 0.5rem'
                    }}>
                        <thead>
                            <tr style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Rang</th>
                                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Joueur</th>
                                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Poste</th>
                                <th style={{ padding: '0.75rem', textAlign: 'center' }}>Âge</th>
                                <th style={{ padding: '0.75rem', textAlign: 'center' }}>Exp.</th>
                                <th style={{ padding: '0.75rem', textAlign: 'center' }}>Score</th>
                                <th style={{ padding: '0.75rem', textAlign: 'left' }}>Statistiques</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedPlayers.map((player, index) => (
                                <tr key={player.id} style={{
                                    background: 'var(--bg-secondary)',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <td style={{
                                        padding: '1rem',
                                        borderTopLeftRadius: '10px',
                                        borderBottomLeftRadius: '10px',
                                        fontSize: '1.2rem',
                                        fontWeight: '700'
                                    }}>
                                        {getMedalEmoji(index)}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div>
                                            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                                                {player.name}
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                                {player.club}
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span className="badge badge-success">{player.position}</span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        {player.age}
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        {player.experience} ans
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <div style={{
                                            display: 'inline-block',
                                            padding: '0.5rem 1rem',
                                            background: 'var(--gradient-gold)',
                                            borderRadius: '15px',
                                            fontWeight: '800',
                                            fontSize: '1.2rem',
                                            color: 'var(--bg-primary)'
                                        }}>
                                            {player.score}
                                        </div>
                                    </td>
                                    <td style={{
                                        padding: '1rem',
                                        borderTopRightRadius: '10px',
                                        borderBottomRightRadius: '10px'
                                    }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem' }}>
                                            <span className="badge badge-info">⚡ {player.stats.speed}</span>
                                            <span className="badge badge-warning">🎯 {player.stats.technique}</span>
                                            <span className="badge badge-success">💪 {player.stats.physical}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {sortedPlayers.length === 0 && (
                <div className="card text-center" style={{ padding: '3rem' }}>
                    <div className="flex-center mb-3">
                        <div style={{
                            width: '100px',
                            height: '100px',
                            background: 'var(--bg-secondary)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem'
                        }}>
                            🏆
                        </div>
                    </div>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                        Aucun Joueur Trouvé
                    </h3>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Modifiez vos filtres ou inscrivez de nouveaux joueurs
                    </p>
                </div>
            )}
        </div>
    );
}

export default PlayerRanking;
