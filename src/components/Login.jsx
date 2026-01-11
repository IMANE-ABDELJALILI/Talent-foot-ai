import React, { useState } from 'react';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('player'); // 'player' or 'admin'

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple authentication (in production, this would be a real API call)
        if (userType === 'admin' && email === 'admin@talentfoot.ma' && password === 'admin123') {
            onLogin({ role: 'admin', name: 'Administrateur', email });
        } else if (userType === 'player') {
            onLogin({ role: 'player', name: email.split('@')[0], email });
        } else {
            alert('Identifiants incorrects');
        }
    };

    return (
        <div className="login-container">
            <div className="login-background">
                <div className="login-card fade-in">
                    <div className="login-header">
                        <div className="login-logo">
                            <img
                                src="/logo-talent-foot-new.png"
                                alt="Talent Foot"
                                style={{ width: '120px', height: '120px', objectFit: 'contain' }}
                            />
                        </div>
                        <h1 className="login-title">TalentFoot AI</h1>
                        <p className="login-subtitle">CAN Maroc 2025 - Détection de Talents</p>
                    </div>

                    <div className="user-type-selector">
                        <button
                            className={`type-btn ${userType === 'player' ? 'active' : ''}`}
                            onClick={() => setUserType('player')}
                        >
                            <span>👤</span>
                            <span>Joueur</span>
                        </button>
                        <button
                            className={`type-btn ${userType === 'admin' ? 'active' : ''}`}
                            onClick={() => setUserType('admin')}
                        >
                            <span>⚙️</span>
                            <span>Administrateur</span>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={userType === 'admin' ? 'admin@talentfoot.ma' : 'votre@email.com'}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Mot de passe</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        {userType === 'admin' && (
                            <div style={{
                                padding: '0.75rem',
                                background: 'rgba(212, 175, 55, 0.1)',
                                borderRadius: '8px',
                                fontSize: '0.85rem',
                                color: 'var(--accent-gold-light)',
                                marginBottom: '1rem'
                            }}>
                                💡 Demo: admin@talentfoot.ma / admin123
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                            <span>🔐</span>
                            <span>Se Connecter</span>
                        </button>
                    </form>

                    <div className="login-footer">
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center' }}>
                            {userType === 'player'
                                ? "Pas encore de compte ? L'inscription se fait après connexion."
                                : "Accès réservé aux administrateurs autorisés"
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
