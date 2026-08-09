import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { coursService, favoriService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

const levelColors = {
  default: { from: '#1a3fd4', to: '#4d7cfe', glow: 'rgba(77,124,254,0.3)', badge: 'badge-blue' },
};

function getLevelStyle(couleur) {
  return {
    gradient: `linear-gradient(135deg, ${couleur}dd, ${couleur}88)`,
    glow: `${couleur}44`,
    border: `${couleur}33`,
  };
}

export default function Bibliotheque() {
  const [niveaux, setNiveaux]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [search, setSearch]       = useState('');
  const [activeLevel, setActive]  = useState('tous');

  useEffect(() => {
    coursService.getAll()
      .then(res => setNiveaux(res.data))
      .catch(() => setError('Impossible de charger les cours'))
      .finally(() => setLoading(false));
  }, []);

  const toggleFavori = async (matiere) => {
    try {
      if (matiere.est_favori) {
        await favoriService.remove(matiere.id);
      } else {
        await favoriService.add(matiere.id);
      }
      setNiveaux(prev => prev.map(n => ({
        ...n,
        matieres: n.matieres.map(m =>
          m.id === matiere.id ? { ...m, est_favori: !m.est_favori } : m
        )
      })));
    } catch {}
  };

  const filtered = niveaux
    .filter(n => activeLevel === 'tous' || n.id === parseInt(activeLevel))
    .map(n => ({
      ...n,
      matieres: n.matieres?.filter(m =>
        m.nom_matiere.toLowerCase().includes(search.toLowerCase()) ||
        (m.description || '').toLowerCase().includes(search.toLowerCase())
      ) || []
    }))
    .filter(n => n.matieres.length > 0);

  const totalMatieres = niveaux.reduce((acc, n) => acc + (n.matieres?.length || 0), 0);

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner" />
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Chargement de la bibliothèque...</p>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <Navbar />

      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: 40, paddingBottom: 64 }}>

          {/* En-tête */}
          <div className="anim-fade-up" style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
              <div>
                <span className="badge badge-blue" style={{ marginBottom: 12 }}>◈ Bibliothèque</span>
                <h1 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                  letterSpacing: '-0.5px', marginBottom: 8,
                }}>
                  Tous les cours
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {totalMatieres} matières réparties sur {niveaux.length} niveaux
                </p>
              </div>

              {/* Barre de recherche */}
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--text-muted)', fontSize: '0.9rem', pointerEvents: 'none',
                }}>🔍</span>
                <input
                  type="text"
                  placeholder="Rechercher une matière..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="input-field"
                  style={{
                    paddingLeft: 40, width: 280,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--border-glass)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Filtres niveaux */}
          <div className="anim-fade-up delay1" style={{ display: 'flex', gap: 8, marginBottom: 36, flexWrap: 'wrap' }}>
            <button
              onClick={() => setActive('tous')}
              className={`btn ${activeLevel === 'tous' ? 'btn-primary' : 'btn-ghost'} btn-sm`}
            >
              Tous les niveaux
            </button>
            {niveaux.map(n => (
              <button
                key={n.id}
                onClick={() => setActive(activeLevel === n.id.toString() ? 'tous' : n.id.toString())}
                className="btn btn-sm"
                style={{
                  background: activeLevel === n.id.toString()
                    ? `linear-gradient(135deg, ${n.couleur}dd, ${n.couleur}88)`
                    : 'rgba(255,255,255,0.04)',
                  color: activeLevel === n.id.toString() ? 'white' : 'var(--text-secondary)',
                  border: `1px solid ${activeLevel === n.id.toString() ? n.couleur + '66' : 'var(--border-glass)'}`,
                }}
              >
                {n.code} — {n.nom}
              </button>
            ))}
          </div>

          {/* Erreur */}
          {error && <div className="alert alert-error" style={{ marginBottom: 24 }}>{error}</div>}

          {/* Niveaux + matières */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>◈</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                {search ? 'Aucune matière ne correspond à ta recherche.' : 'Aucun cours disponible pour le moment.'}
              </p>
              {search && (
                <button onClick={() => setSearch('')} className="btn btn-secondary btn-sm" style={{ marginTop: 16 }}>
                  Effacer la recherche
                </button>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              {filtered.map((niveau, ni) => (
                <div key={niveau.id} className="anim-fade-up" style={{ animationDelay: `${ni * 0.1}s`, opacity: 0 }}>

                  {/* Header niveau */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                    {/* Indicateur couleur */}
                    <div style={{
                      width: 40, height: 40,
                      background: `linear-gradient(135deg, ${niveau.couleur}dd, ${niveau.couleur}66)`,
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontWeight: 800, fontSize: '0.8rem',
                      fontFamily: 'var(--font-display)',
                      boxShadow: `0 4px 12px ${niveau.couleur}44`,
                      flexShrink: 0,
                    }}>
                      {niveau.code}
                    </div>

                    <div>
                      <h2 style={{
                        fontFamily: 'var(--font-display)', fontWeight: 700,
                        fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: 2,
                      }}>
                        {niveau.nom}
                      </h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {niveau.matieres.length} matière{niveau.matieres.length > 1 ? 's' : ''}
                      </p>
                    </div>

                    {/* Ligne décorative */}
                    <div style={{
                      flex: 1, height: 1,
                      background: `linear-gradient(90deg, ${niveau.couleur}33, transparent)`,
                    }} />
                  </div>

                  {/* Grille matières */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                    gap: 16,
                  }}>
                    {niveau.matieres.map((matiere, mi) => (
                      <div
                        key={matiere.id}
                        className="glass-card"
                        style={{
                          padding: 22,
                          cursor: 'pointer',
                          animationDelay: `${mi * 0.05}s`,
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'var(--transition)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-3px)';
                          e.currentTarget.style.borderColor = `${niveau.couleur}44`;
                          e.currentTarget.style.boxShadow = `0 12px 30px ${niveau.couleur}22`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.borderColor = 'var(--border-glass)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        {/* Accent coin supérieur droit */}
                        <div style={{
                          position: 'absolute', top: 0, right: 0,
                          width: 60, height: 60,
                          background: `radial-gradient(circle at top right, ${niveau.couleur}22 0%, transparent 70%)`,
                          pointerEvents: 'none',
                        }} />

                        {/* Header card */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                          {/* Icône matière */}
                          <div style={{
                            width: 44, height: 44,
                            background: `${niveau.couleur}22`,
                            border: `1px solid ${niveau.couleur}33`,
                            borderRadius: 'var(--radius-sm)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '1.1rem',
                            flexShrink: 0,
                          }}>
                            <i className={matiere.icon || 'fas fa-book'} style={{ color: niveau.couleur }} />
                          </div>

                          {/* Bouton favori */}
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleFavori(matiere); }}
                            style={{
                              background: 'none', border: 'none', cursor: 'pointer',
                              padding: 6, borderRadius: 'var(--radius-sm)',
                              transition: 'var(--transition)',
                              fontSize: '1rem',
                              color: matiere.est_favori ? 'var(--gold)' : 'var(--text-muted)',
                            }}
                            title={matiere.est_favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                          >
                            {matiere.est_favori ? '★' : '☆'}
                          </button>
                        </div>

                        {/* Nom */}
                        <h3 style={{
                          fontFamily: 'var(--font-display)', fontWeight: 700,
                          fontSize: '1rem', color: 'var(--text-primary)',
                          marginBottom: 6, lineHeight: 1.3,
                        }}>
                          {matiere.nom_matiere}
                        </h3>

                        {/* Description */}
                        {matiere.description && (
                          <p style={{
                            color: 'var(--text-muted)', fontSize: '0.82rem',
                            lineHeight: 1.5, marginBottom: 14,
                            display: '-webkit-box', WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical', overflow: 'hidden',
                          }}>
                            {matiere.description}
                          </p>
                        )}

                        {/* Footer card */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{
                            fontSize: '0.72rem', fontWeight: 700,
                            color: niveau.couleur,
                            background: `${niveau.couleur}18`,
                            border: `1px solid ${niveau.couleur}33`,
                            padding: '3px 10px',
                            borderRadius: 'var(--radius-full)',
                            letterSpacing: '0.3px',
                          }}>
                            {niveau.code}
                          </span>

                          {matiere.est_favori && (
                            <span style={{
                              fontSize: '0.72rem', color: 'var(--gold)',
                              display: 'flex', alignItems: 'center', gap: 4,
                            }}>
                              ★ Favori
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}