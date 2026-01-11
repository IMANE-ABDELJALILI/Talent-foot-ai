import React, { useState } from 'react';

function PlayerForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        position: '',
        height: '',
        weight: '',
        experience: '',
        club: '',
        nationality: 'Maroc',
        email: '',
        phone: '',
        previousClubs: '',
        achievements: ''
    });

    const positions = [
        'Gardien',
        'Défenseur Central',
        'Défenseur Latéral',
        'Milieu Défensif',
        'Milieu Central',
        'Milieu Offensif',
        'Ailier',
        'Attaquant'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        // Reset form
        setFormData({
            name: '',
            age: '',
            position: '',
            height: '',
            weight: '',
            experience: '',
            club: '',
            nationality: 'Maroc',
            email: '',
            phone: '',
            previousClubs: '',
            achievements: ''
        });
    };

    return (
        <div className="player-form fade-in">
            <h2 className="section-title">
                Inscription Joueur
            </h2>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="flex-center mb-3">
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'var(--gradient-morocco)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.5rem',
                        boxShadow: 'var(--shadow-glow-red)'
                    }}>
                        ⚽
                    </div>
                </div>

                <h3 className="text-center mb-3" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>
                    Formulaire d'Inscription
                </h3>
                <p className="text-center mb-4" style={{ color: 'var(--text-muted)' }}>
                    Remplissez vos informations pour rejoindre la plateforme TalentFoot AI
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-2">
                        <div className="input-group">
                            <label htmlFor="name">Nom Complet *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Ex: Achraf Hakimi"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="age">Âge *</label>
                            <input
                                type="number"
                                id="age"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                placeholder="Ex: 25"
                                min="16"
                                max="40"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="position">Poste *</label>
                            <select
                                id="position"
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Sélectionnez un poste</option>
                                {positions.map(pos => (
                                    <option key={pos} value={pos}>{pos}</option>
                                ))}
                            </select>
                        </div>

                        <div className="input-group">
                            <label htmlFor="nationality">Nationalité *</label>
                            <input
                                type="text"
                                id="nationality"
                                name="nationality"
                                value={formData.nationality}
                                onChange={handleChange}
                                placeholder="Ex: Maroc"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="height">Taille (cm) *</label>
                            <input
                                type="number"
                                id="height"
                                name="height"
                                value={formData.height}
                                onChange={handleChange}
                                placeholder="Ex: 180"
                                min="150"
                                max="220"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="weight">Poids (kg) *</label>
                            <input
                                type="number"
                                id="weight"
                                name="weight"
                                value={formData.weight}
                                onChange={handleChange}
                                placeholder="Ex: 75"
                                min="50"
                                max="120"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="experience">Expérience (années) *</label>
                            <input
                                type="number"
                                id="experience"
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                placeholder="Ex: 5"
                                min="0"
                                max="30"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="club">Club Actuel *</label>
                            <input
                                type="text"
                                id="club"
                                name="club"
                                value={formData.club}
                                onChange={handleChange}
                                placeholder="Ex: Raja Casablanca"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="email">Email *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Ex: joueur@email.com"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="phone">Téléphone *</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Ex: +212 6XX XXX XXX"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="previousClubs">Clubs Précédents</label>
                        <input
                            type="text"
                            id="previousClubs"
                            name="previousClubs"
                            value={formData.previousClubs}
                            onChange={handleChange}
                            placeholder="Ex: Wydad Casablanca, FAR Rabat"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="achievements">Réalisations & Distinctions</label>
                        <textarea
                            id="achievements"
                            name="achievements"
                            value={formData.achievements}
                            onChange={handleChange}
                            placeholder="Ex: Champion du Maroc 2023, Meilleur buteur de la saison..."
                            rows="4"
                        />
                    </div>

                    <div className="flex gap-2 mt-4">
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                            <span>✓</span>
                            <span>Soumettre l'Inscription</span>
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => setFormData({
                                name: '',
                                age: '',
                                position: '',
                                height: '',
                                weight: '',
                                experience: '',
                                club: '',
                                nationality: 'Maroc',
                                email: '',
                                phone: '',
                                previousClubs: '',
                                achievements: ''
                            })}
                        >
                            <span>↺</span>
                            <span>Réinitialiser</span>
                        </button>
                    </div>
                </form>
            </div>

            {/* Info Cards */}
            <div className="grid grid-3 mt-4">
                <div className="card">
                    <div className="flex-center mb-2">
                        <div className="stat-icon red" style={{ width: '60px', height: '60px', fontSize: '1.8rem' }}>
                            📝
                        </div>
                    </div>
                    <h4 className="text-center" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                        Inscription Simple
                    </h4>
                    <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Remplissez le formulaire avec vos informations personnelles et sportives
                    </p>
                </div>

                <div className="card">
                    <div className="flex-center mb-2">
                        <div className="stat-icon green" style={{ width: '60px', height: '60px', fontSize: '1.8rem' }}>
                            🎥
                        </div>
                    </div>
                    <h4 className="text-center" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                        Analyse Vidéo
                    </h4>
                    <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Vos performances seront analysées par notre IA lors des matchs
                    </p>
                </div>

                <div className="card">
                    <div className="flex-center mb-2">
                        <div className="stat-icon gold" style={{ width: '60px', height: '60px', fontSize: '1.8rem' }}>
                            🏆
                        </div>
                    </div>
                    <h4 className="text-center" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                        Classement
                    </h4>
                    <p className="text-center" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Recevez votre score et soyez visible par les recruteurs
                    </p>
                </div>
            </div>
        </div>
    );
}

export default PlayerForm;
