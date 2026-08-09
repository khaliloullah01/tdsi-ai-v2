import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

const cards = [
  {
    path: '/bibliotheque',
    icon: '◈',
    iconBg: 'linear-gradient(135deg, #1a3fd4, #4d7cfe)',
    iconGlow: 'rgba(77,124,254,0.35)',
    title: 'Bibliothèque',
    subtitle: 'Explorer les cours',
    description: 'Accède à tous les cours organisés par niveaux et matières',
    badge: 'Cours disponibles',
    badgeClass: 'badge-blue',
    accent: 'var(--blue-electric)',
  },
  {
    path: '/chatbot',
    icon: '◉',
    iconBg: 'linear-gradient(135deg, #00b4d8, #00d4e8)',
    iconGlow: 'rgba(0,212,232,0.35)',
    title: 'Chatbot IA',
    subtitle: 'Intelligence artificielle',
    description: 'Pose tes questions à l\'IA spécialisée en TDSI',
    badge: 'GPT-3.5 Turbo',
    badgeClass: 'badge-cyan',
    accent: 'var(--cyan)',
  },
  {
    path: '/mes-cours',
    icon: '★',
    iconBg: 'linear-gradient(135deg, #d4a00d, #f0c040)',
    iconGlow: 'rgba(240,192,64,0.35)',
    title: 'Mes Cours',
    subtitle: 'Favoris personnels',
    description: 'Retrouve tes cours mis en favoris pour y accéder rapidement',
    badge: 'Mes favoris',
    badgeClass: 'badge-gold',
    accent: 'var(--gold)',
  },
  {
    path: '/programme',
    icon: '▦',
    iconBg: 'linear-gradient(135deg, #1d8a4e, #39d98a)',
    iconGlow: 'rgba(57,217,138,0.35)',
    title: 'Programme',
    subtitle: 'Planning d\'étude',
    description: 'Organise tes révisions avec un calendrier personnalisé',
    badge: 'Planification',
    badgeClass: 'badge-green',
    accent: 'var(--green-neon)',
  },
  {
    path: '/historique',
    icon: '◷',
    iconBg: 'linear-gradient(135deg, #7b2fd4, #a855f7)',
    iconGlow: 'rgba(168,85,247,0.35)',
    title: 'Historique',
    subtitle: 'Conversations passées',
    description: 'Retrouve et relis toutes tes conversations avec l\'IA',
    badge: 'Archive',
    badgeClass: 'badge-blue',
    accent: '#a855f7',
  },
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <Navbar />

      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: 48, paddingBottom: 64 }}>

          {/* Hero section */}
          <div className="anim-fade-up" style={{ marginBottom: 56 }}>

            {/* Badge */}
            <div style={{ marginBottom: 20 }}>
              <span className="badge badge-blue" style={{ fontSize: '0.75rem' }}>
                ◈ Plateforme TDSI
              </span>
            </div>

            {/* Titre */}
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: 16,
              letterSpacing: '-1px',
            }}>
              {greeting},{' '}
              <span style={{
                background: 'linear-gradient(135deg, var(--blue-electric), var(--cyan))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                {user?.name?.split(' ')[0]}
              </span>{' '}
              👋
            </h1>

            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              maxWidth: 520,
              lineHeight: 1.7,
            }}>
              Que veux-tu faire aujourd'hui ? Explore tes cours, discute avec l'IA ou planifie tes révisions.
            </p>

            {/* Stats rapides */}
            <div style={{
              display: 'flex', gap: 24, marginTop: 28, flexWrap: 'wrap',
            }}>
              {[
                { label: 'Niveaux', value: '4', color: 'var(--blue-electric)' },
                { label: 'IA active', value: '24/7', color: 'var(--cyan)' },
                { label: 'Ressources', value: '∞', color: 'var(--gold)' },
              ].map((stat, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 16px',
                }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: stat.color, fontFamily: 'var(--font-display)' }}>
                    {stat.value}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cards grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 20,
          }}>
            {cards.map((card, i) => (
              <div
                key={card.path}
                onClick={() => navigate(card.path)}
                className="glass-card glow anim-fade-up"
                style={{
                  padding: 28,
                  cursor: 'pointer',
                  animationDelay: `${i * 0.08}s`,
                  opacity: 0,
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'rgba(77,124,254,0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-glass)';
                }}
              >
                {/* Glow de fond au hover */}
                <div style={{
                  position: 'absolute', bottom: -20, right: -20,
                  width: 120, height: 120,
                  background: `radial-gradient(circle, ${card.iconGlow} 0%, transparent 70%)`,
                  borderRadius: '50%',
                  pointerEvents: 'none',
                  transition: 'opacity 0.3s',
                }} />

                {/* Header de la card */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  {/* Icône */}
                  <div style={{
                    width: 52, height: 52,
                    background: card.iconBg,
                    borderRadius: 'var(--radius-md)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem',
                    boxShadow: `0 8px 20px ${card.iconGlow}`,
                    flexShrink: 0,
                    color: 'white',
                    fontWeight: 700,
                  }}>
                    {card.icon}
                  </div>

                  {/* Badge */}
                  <span className={`badge ${card.badgeClass}`}>
                    {card.badge}
                  </span>
                </div>

                {/* Texte */}
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '1.15rem', color: 'var(--text-primary)',
                  marginBottom: 4,
                }}>
                  {card.title}
                </h3>
                <p style={{
                  fontSize: '0.78rem', color: card.accent,
                  fontWeight: 600, marginBottom: 10,
                  letterSpacing: '0.3px', textTransform: 'uppercase',
                }}>
                  {card.subtitle}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {card.description}
                </p>

                {/* Arrow */}
                <div style={{
                  marginTop: 20, display: 'flex', alignItems: 'center', gap: 6,
                  color: card.accent, fontSize: '0.85rem', fontWeight: 600,
                }}>
                  <span>Accéder</span>
                  <span style={{ transition: 'transform 0.2s' }}>→</span>
                </div>
              </div>
            ))}

            {/* Card Admin conditionnelle */}
            {user?.role === 'admin' && (
              <div
                onClick={() => navigate('/admin')}
                className="glass-card anim-fade-up"
                style={{
                  padding: 28, cursor: 'pointer',
                  animationDelay: `${cards.length * 0.08}s`, opacity: 0,
                  border: '1px solid rgba(255,107,107,0.2)',
                  position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'rgba(255,107,107,0.4)';
                  e.currentTarget.style.background = 'rgba(255,107,107,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255,107,107,0.2)';
                  e.currentTarget.style.background = 'var(--bg-card)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <div style={{
                    width: 52, height: 52,
                    background: 'linear-gradient(135deg, #c0392b, #ff6b6b)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem', boxShadow: '0 8px 20px rgba(255,107,107,0.3)',
                  }}>⚙</div>
                  <span className="badge badge-coral">Accès restreint</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', marginBottom: 4 }}>
                  Administration
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--coral)', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                  Panneau admin
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Gérer les cours, chapitres, ressources et utilisateurs
                </p>
                <div style={{ marginTop: 20, color: 'var(--coral)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', gap: 6 }}>
                  <span>Gérer</span><span>→</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}