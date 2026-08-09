import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { favoriService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

export default function MesCours() {
  const [favoris, setFavoris] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    favoriService.getAll()
      .then(res => setFavoris(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const retirerFavori = async (matiereId) => {
    try {
      await favoriService.remove(matiereId);
      setFavoris(prev => prev.filter(f => f.matiere_id !== matiereId));
    } catch {}
  };

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner" />
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Chargement de tes cours...
      </p>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <Navbar />

      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: 40, paddingBottom: 64 }}>

          {/* Header */}
          <div className="anim-fade-up" style={{ marginBottom: 40 }}>
            <span className="badge badge-gold" style={{ marginBottom: 12 }}>★ Mes Cours</span>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
              letterSpacing: '-0.5px', marginBottom: 8,
            }}>
              Mes favoris
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {favoris.length} cours sauvegardé{favoris.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Vide */}
          {favoris.length === 0 ? (
            <div className="glass-card anim-fade-up delay1"
              style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>☆</div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '1.3rem', marginBottom: 8,
              }}>
                Aucun cours favori
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 24 }}>
                Explore la bibliothèque et clique sur ☆ pour sauvegarder tes cours
              </p>
              <button
                onClick={() => navigate('/bibliotheque')}
                className="btn btn-primary"
              >
                Explorer la bibliothèque →
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 16,
            }}>
              {favoris.map((favori, i) => (
                <div
                  key={favori.id}
                  className="glass-card glow anim-fade-up"
                  style={{
                    padding: 24,
                    animationDelay: `${i * 0.06}s`,
                    opacity: 0,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Accent */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                    background: `linear-gradient(90deg, ${favori.matiere?.niveau?.couleur || 'var(--blue-electric)'},
                      transparent)`,
                  }} />

                  {/* Header */}
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'flex-start', marginBottom: 14,
                  }}>
                    <div style={{
                      width: 44, height: 44,
                      background: `${favori.matiere?.niveau?.couleur || 'var(--blue-primary)'}22`,
                      border: `1px solid ${favori.matiere?.niveau?.couleur || 'var(--blue-electric)'}33`,
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.1rem',
                    }}>
                      <i className={favori.matiere?.icon || 'fas fa-book'}
                        style={{ color: favori.matiere?.niveau?.couleur || 'var(--blue-electric)' }} />
                    </div>

                    <button
                      onClick={() => retirerFavori(favori.matiere_id)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--gold)', fontSize: '1.1rem',
                        padding: 6, borderRadius: 'var(--radius-sm)',
                        transition: 'var(--transition)',
                      }}
                      title="Retirer des favoris"
                    >
                      ★
                    </button>
                  </div>

                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: '1rem', marginBottom: 6,
                  }}>
                    {favori.matiere?.nom_matiere}
                  </h3>

                  {favori.matiere?.description && (
                    <p style={{
                      color: 'var(--text-muted)', fontSize: '0.82rem',
                      lineHeight: 1.5, marginBottom: 14,
                      display: '-webkit-box', WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {favori.matiere.description}
                    </p>
                  )}

                  {/* Niveau badge */}
                  <span style={{
                    fontSize: '0.72rem', fontWeight: 700,
                    color: favori.matiere?.niveau?.couleur || 'var(--blue-electric)',
                    background: `${favori.matiere?.niveau?.couleur || 'var(--blue-electric)'}18`,
                    border: `1px solid ${favori.matiere?.niveau?.couleur || 'var(--blue-electric)'}33`,
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                  }}>
                    {favori.matiere?.niveau?.code || 'N/A'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}