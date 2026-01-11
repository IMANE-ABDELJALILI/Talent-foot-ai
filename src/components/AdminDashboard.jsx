import React from 'react';

function AdminDashboard({ players, matches, onAddMatch, user, onLogout }) {
    const pendingPlayers = players.filter(p => p.status === 'pending' || !p.status);
    const approvedPlayers = players.filter(p => p.status === 'approved');

    return (
        <div className="admin-dashboard fade-in">
            <div className="admin-header">
                <div>
                    <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
                        🎯 Tableau de Bord Administrateur
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Bienvenue, {user.name}
                    </p>
                </div>
                <button onClick={onLogout} className="btn btn-outline">
                    <span>🚪</span>
                    <span>Déconnexion</span>
                </button>
            </div>

            {/* Admin Stats */}
            <div className="stats-grid mt-4">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon gold">
                            ⏳
                        </div>
                    </div>
                    <h3 className="stat-value">{pendingPlayers.length}</h3>
                    <p className="stat-label">Inscriptions en Attente</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon green">
                            ✓
                        </div>
                    </div>
                    <h3 className="stat-value">{approvedPlayers.length}</h3>
                    <p className="stat-label">Joueurs Approuvés</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon red">
                            ⚽
                        </div>
                    </div>
                    <h3 className="stat-value">{matches.length}</h3>
                    <p className="stat-label">Matchs Planifiés</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon gold">
                            📊
                        </div>
                    </div>
                    <h3 className="stat-value">{players.length}</h3>
                    <p className="stat-label">Total Joueurs</p>
                </div>
            </div>

            {/* Pending Approvals */}
            {pendingPlayers.length > 0 && (
                <div className="mt-4">
                    <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
                        ⏳ Inscriptions à Approuver
                    </h3>
                    <div className="grid grid-2">
                        {pendingPlayers.map((player) => (
                            <div key={player.id} className="card slide-in-right">
                                <div className="flex-between mb-3">
                                    <div className="flex gap-2" style={{ alignItems: 'center' }}>
                                        <div className="player-avatar">
                                            {player.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>{player.name}</h4>
                                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                {player.position} • {player.age} ans
                                            </p>
                                        </div>
                                    </div>
                                    <span className="badge badge-warning">En Attente</span>
                                </div>

                                <div style={{
                                    background: 'var(--bg-secondary)',
                                    padding: '1rem',
                                    borderRadius: '10px',
                                    marginBottom: '1rem',
                                    fontSize: '0.9rem'
                                }}>
                                    <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)' }}>
                                        <strong>Club:</strong> {player.club}
                                    </p>
                                    <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)' }}>
                                        <strong>Expérience:</strong> {player.experience} ans
                                    </p>
                                    <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)' }}>
                                        <strong>Taille/Poids:</strong> {player.height}cm / {player.weight}kg
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <button className="btn btn-secondary" style={{ flex: 1 }}>
                                        <span>✓</span>
                                        <span>Approuver</span>
                                    </button>
                                    <button className="btn btn-outline" style={{ flex: 1 }}>
                                        <span>✕</span>
                                        <span>Refuser</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* All Players */}
            <div className="mt-4">
                <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
                    👥 Tous les Joueurs
                </h3>
                <div className="card">
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{
                            width: '100%',
                            borderCollapse: 'separate',
                            borderSpacing: '0 0.5rem'
                        }}>
                            <thead>
                                <tr style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                                    <th style={{ padding: '0.75rem', textAlign: 'left' }}>Joueur</th>
                                    <th style={{ padding: '0.75rem', textAlign: 'left' }}>Poste</th>
                                    <th style={{ padding: '0.75rem', textAlign: 'center' }}>Âge</th>
                                    <th style={{ padding: '0.75rem', textAlign: 'center' }}>Score</th>
                                    <th style={{ padding: '0.75rem', textAlign: 'center' }}>Statut</th>
                                    <th style={{ padding: '0.75rem', textAlign: 'center' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {players.map((player) => (
                                    <tr key={player.id} style={{ background: 'var(--bg-secondary)' }}>
                                        <td style={{ padding: '1rem', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px' }}>
                                            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                                                {player.name}
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                                {player.club}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span className="badge badge-success">{player.position}</span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            {player.age}
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                background: 'var(--gradient-gold)',
                                                borderRadius: '12px',
                                                fontWeight: '700',
                                                color: 'var(--bg-primary)'
                                            }}>
                                                {player.score}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                                            {player.status === 'approved' ? (
                                                <span className="badge badge-success">Approuvé</span>
                                            ) : (
                                                <span className="badge badge-warning">En Attente</span>
                                            )}
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'center', borderTopRightRadius: '10px', borderBottomRightRadius: '10px' }}>
                                            <button className="btn btn-accent" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                                                Détails
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
