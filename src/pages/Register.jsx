import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '', role: 'etudiant'
  });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const res = await authService.register(form);
      login(res.data.user, res.data.token);
      navigate('/home');
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
    } finally {
      setLoading(false);
    }
  };

  const fieldError = (name) => errors[name] ? (
    <span style={{ fontSize: '0.78rem', color: 'var(--coral)', marginTop: 4, display: 'block' }}>
      ⚠ {errors[name][0]}
    </span>
  ) : null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '32px 0' }}>
      <AnimatedBackground />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 480, padding: '0 24px' }}>

        {/* Logo */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 28 }}>
          <a href="/login" style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #fff, var(--blue-light))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            textDecoration: 'none', letterSpacing: '-1px',
          }}>
            tdsi<span style={{
              background: 'linear-gradient(135deg, var(--gold), #ffaa00)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>.ai</span>
          </a>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 6 }}>
            Créer ton compte et accède à la plateforme
          </p>
        </div>

        {/* Card */}
        <div className="glass-card anim-fade-up delay1" style={{ padding: 32 }}>

          <div style={{
            height: 3,
            background: 'linear-gradient(90deg, var(--cyan), var(--blue-electric), var(--gold))',
            borderRadius: '3px 3px 0 0',
            marginBottom: 28,
            marginLeft: -32, marginRight: -32, marginTop: -32,
            borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)',
          }} />

          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700,
            color: 'var(--text-primary)', marginBottom: 6,
          }}>
            Inscription
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem', marginBottom: 24 }}>
            Rejoins la communauté TDSI
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Nom */}
            <div className="input-group">
              <label className="input-label">Nom complet</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Ton prénom et nom" required className="input-field" />
              </div>
              {fieldError('name')}
            </div>

            {/* Email */}
            <div className="input-group">
              <label className="input-label">Email</label>
              <div className="input-wrapper">
                <span className="input-icon">✉</span>
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="ton@email.com" required className="input-field" />
              </div>
              {fieldError('email')}
            </div>

            {/* Mot de passe */}
            <div className="input-group">
              <label className="input-label">Mot de passe <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>(min. 8 caractères)</span></label>
              <div className="input-wrapper">
                <span className="input-icon">🔑</span>
                <input type="password" name="password" value={form.password} onChange={handleChange}
                  placeholder="••••••••" required className="input-field" />
              </div>
              {fieldError('password')}
            </div>

            {/* Confirmation */}
            <div className="input-group">
              <label className="input-label">Confirmer le mot de passe</label>
              <div className="input-wrapper">
                <span className="input-icon">🔑</span>
                <input type="password" name="password_confirmation" value={form.password_confirmation}
                  onChange={handleChange} placeholder="••••••••" required className="input-field" />
              </div>
            </div>

            {/* Bouton */}
            <button type="submit" disabled={loading}
              className="btn btn-primary btn-full btn-lg" style={{ marginTop: 8 }}>
              {loading ? (
                <><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Inscription...</>
              ) : "Créer mon compte →"}
            </button>
          </form>

          <div className="divider" />

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Déjà un compte ?{' '}
            <Link to="/login" style={{ color: 'var(--blue-electric)', fontWeight: 600, textDecoration: 'none' }}>
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}