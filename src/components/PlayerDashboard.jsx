import React from 'react';

function PlayerDashboard({ user, onLogout }) {
    // Simulated player data
    const playerProfile = {
        name: user.name,
        age: 20,
        position: 'Milieu Offensif',
        club: 'Académie Mohammed VI',
        score: 82,
        status: 'approved',
        stats: {
            speed: 85,
            technique: 83,
            physical: 78,
            tactical: 80,
            mental: 79
        },
        matches: 3,
        goals: 5,
        assists: 7
    };

    return (
        <div className="player-dashboard fade-in">
            <div className="flex-between mb-4">
                <div>
                    <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
                        👋 Bienvenue, {playerProfile.name}!
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Voici votre profil et vos statistiques
                    </p>
                </div>
                <button onClick={onLogout} className="btn btn-outline">
                    <span>🚪</span>
                    <span>Déconnexion</span>
                </button>
            </div>

            {/* Player Profile Card */}
            <div className="grid grid-2 mb-4">
                <div className="card">
                    <div className="flex-center mb-3">
                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            background: 'var(--gradient-morocco)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem',
                            fontWeight: '800',
                            color: 'white',
                            boxShadow: 'var(--shadow-glow-red)'
                        }}>
                            {playerProfile.name.split(' ').map(n => n[0]).join('')}
                        </div>
                    </div>

                    <h3 className="text-center" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
                        {playerProfile.name}
                    </h3>
                    <p className="text-center" style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                        {playerProfile.position} • {playerProfile.age} ans
                    </p>

                    <div className="flex-center gap-2 mb-3">
                        <span className="badge badge-success">{playerProfile.club}</span>
                        {playerProfile.status === 'approved' && (
                            <span className="badge badge-success">✓ Profil Approuvé</span>
                        )}
                    </div>

                    <div style={{
                        background: 'var(--gradient-gold)',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}>
                        <h4 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--bg-primary)', margin: 0 }}>
                            {playerProfile.score}
                        </h4>
                        <p style={{ color: 'var(--bg-primary)', fontWeight: '600', margin: 0 }}>
                            SCORE GLOBAL
                        </p>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                        📊 Statistiques Rapides
                    </h3>

                    <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                margin: '0 auto 0.5rem',
                                borderRadius: '12px',
                                background: 'rgba(193, 39, 45, 0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem'
                            }}>
                                ⚽
                            </div>
                            <h4 style={{ fontSize: '1.5rem', margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>
                                {playerProfile.matches}
                            </h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                                Matchs
                            </p>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                margin: '0 auto 0.5rem',
                                borderRadius: '12px',
                                background: 'rgba(0, 98, 51, 0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem'
                            }}>
                                🎯
                            </div>
                            <h4 style={{ fontSize: '1.5rem', margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>
                                {playerProfile.goals}
                            </h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                                Buts
                            </p>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                margin: '0 auto 0.5rem',
                                borderRadius: '12px',
                                background: 'rgba(212, 175, 55, 0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem'
                            }}>
                                🤝
                            </div>
                            <h4 style={{ fontSize: '1.5rem', margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>
                                {playerProfile.assists}
                            </h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                                Passes D.
                            </p>
                        </div>
                    </div>

                    <div className="mt-4">
                        <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
                            Performances Détaillées
                        </h4>

                        <div className="progress-bar">
                            {Object.entries(playerProfile.stats).map(([key, value]) => (
                                <div key={key} className="progress-item">
                                    <div className="progress-header">
                                        <span className="progress-label" style={{ textTransform: 'capitalize' }}>
                                            {key === 'speed' ? 'Vitesse' :
                                                key === 'technique' ? 'Technique' :
                                                    key === 'physical' ? 'Physique' :
                                                        key === 'tactical' ? 'Tactique' : 'Mental'}
                                        </span>
                                        <span className="progress-value">{value}</span>
                                    </div>
                                    <div className="progress-track">
                                        <div className="progress-fill" style={{ width: `${value}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Next Matches */}
            <div className="card">
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                    📅 Prochains Matchs
                </h3>
                <div className="grid grid-2">
                    <div style={{
                        background: 'var(--bg-secondary)',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)'
                    }}>
                        <div className="flex-between mb-2">
                            <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>Match de Détection #1</h4>
                            <span className="badge badge-success">Confirmé</span>
                        </div>
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                            📅 Samedi 15 Janvier 2026
                        </p>
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                            ⏰ 16:00
                        </p>
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                            📍 Stade Mohammed V, Casablanca
                        </p>
                    </div>

                    <div style={{
                        background: 'var(--bg-secondary)',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)'
                    }}>
                        <div className="flex-between mb-2">
                            <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>Match de Détection #2</h4>
                            <span className="badge badge-warning">En Attente</span>
                        </div>
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                            📅 Dimanche 20 Janvier 2026
                        </p>
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                            ⏰ 18:00
                        </p>
                        <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                            📍 Complexe Prince Moulay Abdellah, Rabat
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PlayerDashboard;
