import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { historiqueService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

export default function Historique() {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading]             = useState(true);
  const navigate                          = useNavigate();

  useEffect(() => {
    historiqueService.getAll()
      .then(res => setConversations(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const supprimer = async (id) => {
    if (!confirm('Supprimer cette conversation ?')) return;
    try {
      await historiqueService.delete(id);
      setConversations(prev => prev.filter(c => c.id !== id));
    } catch {}
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner" />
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
            <span className="badge badge-blue" style={{ marginBottom: 12 }}>◷ Historique</span>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
              letterSpacing: '-0.5px', marginBottom: 8,
            }}>
              Mes conversations
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {conversations.length} conversation{conversations.length > 1 ? 's' : ''} avec l'IA
            </p>
          </div>

          {/* Vide */}
          {conversations.length === 0 ? (
            <div className="glass-card anim-fade-up delay1"
              style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>◷</div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '1.3rem', marginBottom: 8,
              }}>
                Aucune conversation
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: '0.9rem' }}>
                Commence une conversation avec le Chatbot IA
              </p>
              <button
                onClick={() => navigate('/chatbot')}
                className="btn btn-primary"
              >
                Ouvrir le chatbot →
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {conversations.map((conv, i) => (
                <div
                  key={conv.id}
                  className="glass-card anim-fade-up"
                  style={{
                    padding: '18px 24px',
                    animationDelay: `${i * 0.05}s`, opacity: 0,
                    display: 'flex', alignItems: 'center',
                    gap: 16, cursor: 'pointer',
                  }}
                  onClick={() => navigate('/chatbot', { state: { conversationId: conv.id } })}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--border-active)';
                    e.currentTarget.style.background = 'var(--bg-card-hover)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border-glass)';
                    e.currentTarget.style.background = 'var(--bg-card)';
                  }}
                >
                  {/* Icône */}
                  <div style={{
                    width: 42, height: 42, flexShrink: 0,
                    background: 'rgba(77,124,254,0.15)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '1.1rem',
                  }}>
                    ◉
                  </div>

                  {/* Infos */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{
                      fontFamily: 'var(--font-display)', fontWeight: 600,
                      fontSize: '0.95rem', marginBottom: 3,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>
                      {conv.titre || 'Nouvelle conversation'}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                      {formatDate(conv.created_at)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        navigate('/chatbot', { state: { conversationId: conv.id } });
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      Ouvrir
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); supprimer(conv.id); }}
                      className="btn btn-danger btn-sm"
                    >
                      ✕
                    </button>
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