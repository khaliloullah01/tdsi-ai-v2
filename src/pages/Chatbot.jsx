import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { chatbotService, historiqueService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: 16,
    }}>
      {/* Avatar IA */}
      {!isUser && (
        <div style={{
          width: 32, height: 32, flexShrink: 0,
          background: 'linear-gradient(135deg, var(--blue-primary), var(--cyan))',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.85rem', marginRight: 10, marginTop: 4,
        }}>◉</div>
      )}

      {/* Bulle */}
      <div style={{
        maxWidth: '70%',
        padding: '12px 16px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        background: isUser
          ? 'linear-gradient(135deg, var(--blue-primary), var(--blue-electric))'
          : 'var(--bg-card)',
        border: isUser ? 'none' : '1px solid var(--border-glass)',
        color: 'var(--text-primary)',
        fontSize: '0.9rem',
        lineHeight: 1.6,
        boxShadow: isUser ? '0 4px 15px rgba(26,63,212,0.3)' : 'none',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {msg.contenu}
      </div>
    </div>
  );
}

export default function Chatbot() {
  const [messages, setMessages]         = useState([]);
  const [input, setInput]               = useState('');
  const [loading, setLoading]           = useState(false);
  const [conversationId, setConvId]     = useState(null);
  const [conversations, setConversations] = useState([]);
  const [sidebarOpen, setSidebar]       = useState(false);
  const bottomRef                       = useRef(null);
  const location                        = useLocation();

  // Charger les conversations
  useEffect(() => {
    historiqueService.getAll()
      .then(res => setConversations(res.data))
      .catch(() => {});
  }, []);

  // Charger une conversation depuis l'historique
  useEffect(() => {
    const id = location.state?.conversationId;
    if (id) chargerConversation(id);
  }, [location.state]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const chargerConversation = async (id) => {
    try {
      const res = await historiqueService.getById(id);
      setConvId(id);
      setMessages(res.data.messages || []);
      setSidebar(false);
    } catch {}
  };

  const nouvelleConversation = () => {
    setConvId(null);
    setMessages([]);
    setSidebar(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput('');
    setLoading(true);

    // Ajouter message user
    setMessages(prev => [...prev, { role: 'user', contenu: text }]);

    try {
      const res = await chatbotService.sendMessage({
        message: text,
        conversation_id: conversationId,
      });

      setConvId(res.data.conversation_id);
      setMessages(prev => [...prev, {
        role: 'assistant',
        contenu: res.data.response,
      }]);

      // Rafraîchir la sidebar
      historiqueService.getAll()
        .then(r => setConversations(r.data))
        .catch(() => {});
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        contenu: '❌ Erreur : impossible de contacter l\'IA. Vérifie ta clé OpenAI.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <Navbar />

      <div className="page-wrapper" style={{ display: 'flex', height: 'calc(100vh - 68px)' }}>

        {/* Sidebar conversations */}
        <div style={{
          width: sidebarOpen ? 280 : 0,
          minWidth: sidebarOpen ? 280 : 0,
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          borderRight: '1px solid var(--border-glass)',
          background: 'rgba(6,11,26,0.6)',
          backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border-glass)' }}>
            <button
              onClick={nouvelleConversation}
              className="btn btn-primary btn-full btn-sm"
            >
              + Nouvelle conversation
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
            {conversations.map(conv => (
              <div
                key={conv.id}
                onClick={() => chargerConversation(conv.id)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  marginBottom: 4,
                  background: conv.id === conversationId
                    ? 'rgba(77,124,254,0.15)' : 'transparent',
                  border: `1px solid ${conv.id === conversationId
                    ? 'var(--border-subtle)' : 'transparent'}`,
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => {
                  if (conv.id !== conversationId)
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={e => {
                  if (conv.id !== conversationId)
                    e.currentTarget.style.background = 'transparent';
                }}
              >
                <p style={{
                  fontSize: '0.83rem', color: 'var(--text-secondary)',
                  whiteSpace: 'nowrap', overflow: 'hidden',
                  textOverflow: 'ellipsis', margin: 0,
                }}>
                  {conv.titre || 'Conversation'}
                </p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', margin: '3px 0 0' }}>
                  {new Date(conv.created_at).toLocaleDateString('fr-FR')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Zone principale */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

          {/* Barre du haut */}
          <div style={{
            padding: '14px 20px',
            borderBottom: '1px solid var(--border-glass)',
            background: 'rgba(6,11,26,0.5)',
            backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            {/* Toggle sidebar */}
            <button
              onClick={() => setSidebar(!sidebarOpen)}
              className="btn btn-ghost btn-sm"
              style={{ padding: '6px 10px' }}
            >
              ☰
            </button>

            {/* Titre */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, var(--blue-primary), var(--cyan))',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.9rem',
              }}>◉</div>
              <div>
                <p style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '0.95rem', margin: 0,
                }}>
                  Chatbot TDSI
                </p>
                <p style={{ fontSize: '0.72rem', color: 'var(--green-neon)', margin: 0 }}>
                  ● En ligne
                </p>
              </div>
            </div>

            {/* Bouton nouvelle conv */}
            <button
              onClick={nouvelleConversation}
              className="btn btn-ghost btn-sm"
              style={{ marginLeft: 'auto' }}
            >
              + Nouvelle
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: 'auto',
            padding: '24px 20px',
          }}>
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', paddingTop: 60 }}>
                <div style={{
                  width: 64, height: 64, margin: '0 auto 20px',
                  background: 'linear-gradient(135deg, var(--blue-primary), var(--cyan))',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.8rem',
                  boxShadow: '0 8px 24px rgba(26,63,212,0.4)',
                  animation: 'float-y 4s ease-in-out infinite',
                }}>◉</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '1.2rem', marginBottom: 8,
                }}>
                  Bonjour ! Je suis l'IA TDSI
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: 400, margin: '0 auto 28px' }}>
                  Spécialisé en Transmission de Données et Sécurité de l'Information. Pose-moi n'importe quelle question !
                </p>

                {/* Suggestions */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                  {[
                    "C'est quoi le protocole TCP/IP ?",
                    "Explique le chiffrement AES",
                    "Qu'est-ce qu'un VPN ?",
                    "Comment fonctionne HTTPS ?",
                  ].map((s, i) => (
                    <button
                      key={i}
                      onClick={() => { setInput(s); }}
                      className="btn btn-ghost btn-sm"
                      style={{ fontSize: '0.8rem' }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, i) => (
                  <Message key={i} msg={msg} />
                ))}
                {loading && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                    <div style={{
                      width: 32, height: 32,
                      background: 'linear-gradient(135deg, var(--blue-primary), var(--cyan))',
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.85rem',
                    }}>◉</div>
                    <div style={{
                      padding: '12px 16px',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-glass)',
                      borderRadius: '18px 18px 18px 4px',
                      display: 'flex', gap: 6, alignItems: 'center',
                    }}>
                      {[0, 1, 2].map(j => (
                        <div key={j} style={{
                          width: 7, height: 7,
                          borderRadius: '50%',
                          background: 'var(--blue-electric)',
                          animation: 'twinkle 1.2s ease-in-out infinite',
                          animationDelay: `${j * 0.2}s`,
                        }} />
                      ))}
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </>
            )}
          </div>

          {/* Input zone */}
          <div style={{
            padding: '16px 20px',
            borderTop: '1px solid var(--border-glass)',
            background: 'rgba(6,11,26,0.5)',
            backdropFilter: 'blur(10px)',
          }}>
            <div style={{
              display: 'flex', gap: 10, alignItems: 'flex-end',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-glass)',
              borderRadius: 'var(--radius-lg)',
              padding: '10px 14px',
              transition: 'var(--transition)',
            }}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--border-active)'}
            onBlur={e => e.currentTarget.style.borderColor = 'var(--border-glass)'}
            >
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Pose ta question... (Entrée pour envoyer)"
                disabled={loading}
                rows={1}
                style={{
                  flex: 1, background: 'none', border: 'none',
                  outline: 'none', color: 'var(--text-primary)',
                  fontSize: '0.9rem', lineHeight: 1.6,
                  fontFamily: 'var(--font-body)',
                  resize: 'none', maxHeight: 120,
                }}
                onInput={e => {
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="btn btn-primary btn-sm"
                style={{ flexShrink: 0, padding: '8px 16px' }}
              >
                {loading ? '...' : '→'}
              </button>
            </div>
            <p style={{
              fontSize: '0.72rem', color: 'var(--text-muted)',
              textAlign: 'center', marginTop: 8,
            }}>
              Shift+Entrée pour nouvelle ligne
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}