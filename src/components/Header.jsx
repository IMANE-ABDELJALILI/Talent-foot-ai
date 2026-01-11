import React from 'react';

function Header({ activeTab, setActiveTab, userRole = 'player' }) {
    const adminTabs = [
        { id: 'admin-dashboard', label: 'Tableau de Bord Admin', icon: '🎯' },
        { id: 'matches', label: 'Gestion Matchs', icon: '⚽' },
        { id: 'classement', label: 'Classement', icon: '🏆' }
    ];

    const playerTabs = [
        { id: 'player-dashboard', label: 'Mon Profil', icon: '👤' },
        { id: 'inscription', label: 'Inscription', icon: '✍️' },
        { id: 'classement', label: 'Classement', icon: '🏆' }
    ];

    const tabs = userRole === 'admin' ? adminTabs : playerTabs;

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <div className="logo">
                        <div className="logo-icon">
                            <img
                                src="/logo-talent-foot-new.png"
                                alt="Talent Foot"
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    objectFit: 'contain',
                                    filter: 'drop-shadow(0 0 15px rgba(193, 39, 45, 0.5))'
                                }}
                            />
                        </div>
                        <div className="logo-text">
                            <h1>TalentFoot AI</h1>
                            <p>CAN Maroc 2025 - Détection de Talents</p>
                        </div>
                    </div>

                    <nav className="nav-tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <span>{tab.icon}</span>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;
