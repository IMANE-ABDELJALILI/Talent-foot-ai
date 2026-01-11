import React, { useState } from 'react';

function MatchScheduler({ matches, onAddMatch, players }) {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        location: '',
        description: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddMatch(formData);
        setFormData({
            date: '',
            time: '',
            location: '',
            description: ''
        });
        setShowForm(false);
    };

    const stadiums = [
        'Stade Mohammed V, Casablanca',
        'Complexe Sportif Prince Moulay Abdellah, Rabat',
        'Stade de Marrakech, Marrakech',
        'Stade Adrar, Agadir',
        'Stade Municipal, Kénitra',
        'Stade Saniat Rmel, Tétouan'
    ];

    return (
        <div className="match-scheduler fade-in">
            <div className="flex-between mb-4">
                <h2 className="section-title" style={{ marginBottom: 0 }}>
                    Planification des Matchs
                </h2>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    <span>{showForm ? '✕' : '+'}</span>
                    <span>{showForm ? 'Annuler' : 'Nouveau Match'}</span>
                </button>
            </div>

            {showForm && (
                <div className="card mb-4 slide-in-right">
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                        Planifier un Nouveau Match
                    </h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-2">
                            <div className="input-group">
                                <label htmlFor="date">Date du Match *</label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="time">Heure *</label>
                                <input
                                    type="time"
                                    id="time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="location">Stade / Lieu *</label>
                            <select
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Sélectionnez un stade</option>
                                {stadiums.map(stadium => (
                                    <option key={stadium} value={stadium}>{stadium}</option>
                                ))}
                            </select>
                        </div>

                        <div className="input-group">
                            <label htmlFor="description">Description / Notes</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Ex: Match de détection pour les joueurs U21..."
                                rows="3"
                            />
                        </div>

                        <div className="flex gap-2">
                            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                <span>✓</span>
                                <span>Planifier le Match</span>
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => setShowForm(false)}
                            >
                                Annuler
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Stats */}
            <div className="stats-grid mb-4">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon red">
                            ⚽
                        </div>
                    </div>
                    <h3 className="stat-value">{matches.length}</h3>
                    <p className="stat-label">Total Matchs</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon green">
                            📅
                        </div>
                    </div>
                    <h3 className="stat-value">{matches.filter(m => m.status === 'Planifié').length}</h3>
                    <p className="stat-label">Matchs à Venir</p>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon gold">
                            👥
                        </div>
                    </div>
                    <h3 className="stat-value">{players.length}</h3>
                    <p className="stat-label">Joueurs Disponibles</p>
                </div>
            </div>

            {/* Matches List */}
            <div className="grid grid-2">
                {matches.map((match, index) => (
                    <div key={match.id} className="card slide-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="flex-between mb-3">
                            <div className="flex gap-2" style={{ alignItems: 'center' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'var(--gradient-morocco)',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem',
                                    boxShadow: 'var(--shadow-glow-red)'
                                }}>
                                    ⚽
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>Match #{match.id}</h3>
                                    <span className="badge badge-success" style={{ marginTop: '0.25rem' }}>{match.status}</span>
                                </div>
                            </div>
                        </div>

                        <div style={{
                            background: 'var(--bg-secondary)',
                            padding: '1rem',
                            borderRadius: '10px',
                            marginBottom: '1rem'
                        }}>
                            <div style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                                <p style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{ fontSize: '1.2rem' }}>📅</span>
                                    <span style={{ fontWeight: '500' }}>
                                        {new Date(match.date).toLocaleDateString('fr-FR', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </p>
                                <p style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{ fontSize: '1.2rem' }}>⏰</span>
                                    <span style={{ fontWeight: '500' }}>{match.time}</span>
                                </p>
                                <p style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{ fontSize: '1.2rem' }}>📍</span>
                                    <span style={{ fontWeight: '500' }}>{match.location}</span>
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button className="btn btn-secondary" style={{ flex: 1, fontSize: '0.85rem' }}>
                                <span>👁️</span>
                                <span>Détails</span>
                            </button>
                            <button className="btn btn-accent" style={{ flex: 1, fontSize: '0.85rem' }}>
                                <span>✏️</span>
                                <span>Modifier</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {matches.length === 0 && (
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
                            ⚽
                        </div>
                    </div>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                        Aucun Match Planifié
                    </h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                        Commencez par planifier votre premier match de détection
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowForm(true)}
                    >
                        <span>+</span>
                        <span>Planifier un Match</span>
                    </button>
                </div>
            )}
        </div>
    );
}

export default MatchScheduler;
