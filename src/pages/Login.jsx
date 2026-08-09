import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';

export default function Login() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authService.login(form);
      login(res.data.user, res.data.token);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <AnimatedBackground />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 440, padding: '0 24px' }}>

        {/* Logo + titre */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            marginBottom: 16,
          }}>
            {/* Icône décorative */}
            <div style={{
              width: 52, height: 52,
              borderRadius: '14px',
              background: 'linear-gradient(135deg, var(--blue-primary), var(--blue-electric))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem',
              boxShadow: '0 8px 24px rgba(26,63,212,0.4)',
              animation: 'float-y 4s ease-in-out infinite',
            }}>
              🔒
            </div>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.2rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #ffffff 0%, var(--blue-light) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-1px',
            }}>
              tdsi<span style={{
                background: 'linear-gradient(135deg, var(--gold), #ffaa00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>.ai</span>
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Plateforme d'apprentissage en TDSI
          </p>
        </div>

        {/* Card principale */}
        <div className="glass-card anim-fade-up delay1" style={{ padding: 32 }}>

          {/* Ligne décorative haut */}
          <div style={{
            height: 3,
            background: 'linear-gradient(90deg, var(--blue-primary), var(--blue-electric), var(--cyan))',
            borderRadius: '3px 3px 0 0',
            marginBottom: 28,
            marginLeft: -32, marginRight: -32, marginTop: -32,
            borderTopLeftRadius: 'var(--radius-lg)',
            borderTopRightRadius: 'var(--radius-lg)',
          }} />

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: 6,
          }}>
            Connexion
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 24 }}>
            Accède à tes cours et à l'IA pédagogique
          </p>

          {/* Erreur */}
          {error && (
            <div className="alert alert-error" style={{ marginBottom: 20 }}>
              <span>⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Email */}
            <div className="input-group">
              <label className="input-label">Adresse email</label>
              <div className="input-wrapper">
                <span className="input-icon">✉</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="ton@email.com"
                  required
                  className="input-field"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="input-label">Mot de passe</label>
                <Link
                  to="/forgot-password"
                  style={{ fontSize: '0.78rem', color: 'var(--blue-electric)', textDecoration: 'none' }}
                >
                  Oublié ?
                </Link>
              </div>
              <div className="input-wrapper">
                <span className="input-icon">🔑</span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="input-field"
                />
              </div>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-full btn-lg"
              style={{ marginTop: 8, letterSpacing: '0.3px' }}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                  Connexion...
                </>
              ) : (
                <>Se connecter →</>
              )}
            </button>
          </form>

          <div className="divider" />

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Pas encore de compte ?{' '}
            <Link to="/register" style={{ color: 'var(--blue-electric)', fontWeight: 600, textDecoration: 'none' }}>
              Créer un compte
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="anim-fade-up delay2" style={{
          textAlign: 'center',
          marginTop: 24,
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
        }}>
          Transmission de Données & Sécurité de l'Information
        </p>
      </div>
    </div>
  );
}