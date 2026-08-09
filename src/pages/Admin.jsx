import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

const api = (url, opts = {}) => {
  const token = localStorage.getItem('token');
  return fetch(`http://127.0.0.1:8000/api${url}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
    },
    ...opts,
  }).then(r => r.json());
};

export default function Admin() {
  const { user }                            = useAuth();
  const navigate                            = useNavigate();
  const [tab, setTab]                       = useState('matieres');
  const [niveaux, setNiveaux]               = useState([]);
  const [matieres, setMatieres]             = useState([]);
  const [chapitres, setChapitres]           = useState([]);
  const [users, setUsers]                   = useState([]);
  const [loading, setLoading]               = useState(true);
  const [success, setSuccess]               = useState('');
  const [formMatiere, setFormMatiere]       = useState({ nom_matiere: '', niveau_id: '', description: '', icon: 'fas fa-book', est_publique: true });
  const [formChapitre, setFormChapitre]     = useState({ titre_chapitre: '', matiere_id: '', ordre_chapitre: 1, contenu: '' });

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/home'); return; }
    loadAll();
  }, [user]);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [nv, mat, chap, us] = await Promise.all([
        api('/admin/niveaux'),
        api('/admin/matieres'),
        api('/admin/chapitres'),
        api('/admin/users'),
      ]);
      setNiveaux(nv); setMatieres(mat);
      setChapitres(chap); setUsers(us);
    } catch {}
    setLoading(false);
  };

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 3000);
  };

  const createMatiere = async (e) => {
    e.preventDefault();
    await api('/admin/matieres', {
      method: 'POST',
      body: JSON.stringify(formMatiere),
    });
    setFormMatiere({ nom_matiere: '', niveau_id: '', description: '', icon: 'fas fa-book', est_publique: true });
    loadAll();
    showSuccess('✅ Matière créée avec succès !');
  };

  const deleteMatiere = async (id) => {
    if (!confirm('Supprimer cette matière et tous ses chapitres ?')) return;
    await api(`/admin/matieres/${id}`, { method: 'DELETE' });
    loadAll();
    showSuccess('✅ Matière supprimée');
  };

  const createChapitre = async (e) => {
    e.preventDefault();
    await api('/admin/chapitres', {
      method: 'POST',
      body: JSON.stringify(formChapitre),
    });
    setFormChapitre({ titre_chapitre: '', matiere_id: '', ordre_chapitre: 1, contenu: '' });
    loadAll();
    showSuccess('✅ Chapitre créé avec succès !');
  };

  const deleteChapitre = async (id) => {
    if (!confirm('Supprimer ce chapitre ?')) return;
    await api(`/admin/chapitres/${id}`, { method: 'DELETE' });
    loadAll();
    showSuccess('✅ Chapitre supprimé');
  };

  const TABS = [
    { key: 'matieres',  label: 'Matières',   count: matieres.length,  color: 'var(--blue-electric)' },
    { key: 'chapitres', label: 'Chapitres',   count: chapitres.length, color: 'var(--cyan)' },
    { key: 'users',     label: 'Utilisateurs',count: users.length,     color: 'var(--gold)' },
  ];

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <Navbar />

      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: 40, paddingBottom: 64 }}>

          {/* Header */}
          <div className="anim-fade-up" style={{ marginBottom: 32 }}>
            <span className="badge badge-coral" style={{ marginBottom: 12 }}>⚙ Administration</span>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', letterSpacing: '-0.5px',
            }}>
              Panel Admin
            </h1>
          </div>

          {/* Stats rapides */}
          <div className="anim-fade-up delay1" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: 14, marginBottom: 32,
          }}>
            {[
              { label: 'Niveaux',    value: niveaux.length,   color: 'var(--blue-light)' },
              { label: 'Matières',   value: matieres.length,  color: 'var(--blue-electric)' },
              { label: 'Chapitres',  value: chapitres.length, color: 'var(--cyan)' },
              { label: 'Utilisateurs', value: users.length,  color: 'var(--gold)' },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: '16px 18px' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: '1.8rem', color: s.color,
                }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Message succès */}
          {success && (
            <div className="alert alert-success anim-fade" style={{ marginBottom: 20 }}>
              {success}
            </div>
          )}

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="btn btn-sm"
                style={{
                  background: tab === t.key ? t.color + '22' : 'rgba(255,255,255,0.04)',
                  color: tab === t.key ? t.color : 'var(--text-muted)',
                  border: `1px solid ${tab === t.key ? t.color + '44' : 'var(--border-glass)'}`,
                  fontWeight: tab === t.key ? 700 : 500,
                }}
              >
                {t.label}
                <span style={{
                  background: tab === t.key ? t.color + '33' : 'rgba(255,255,255,0.08)',
                  padding: '1px 7px', borderRadius: 'var(--radius-full)',
                  fontSize: '0.72rem', marginLeft: 6,
                }}>
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          {/* ── TAB MATIÈRES ── */}
          {tab === 'matieres' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 24, alignItems: 'start' }}>

              {/* Formulaire */}
              <div className="glass-card anim-fade-up" style={{ padding: 24 }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '1rem', marginBottom: 20, color: 'var(--blue-light)',
                }}>
                  ＋ Nouvelle matière
                </h3>
                <form onSubmit={createMatiere} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="input-group">
                    <label className="input-label">Nom *</label>
                    <input type="text" required value={formMatiere.nom_matiere}
                      onChange={e => setFormMatiere({...formMatiere, nom_matiere: e.target.value})}
                      placeholder="Ex: Réseaux Informatiques" className="input-field" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Niveau *</label>
                    <select required value={formMatiere.niveau_id}
                      onChange={e => setFormMatiere({...formMatiere, niveau_id: e.target.value})}
                      className="input-field" style={{ appearance: 'none' }}>
                      <option value="">— Choisir —</option>
                      {niveaux.map(n => (
                        <option key={n.id} value={n.id}>{n.nom}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Icône FontAwesome</label>
                    <input type="text" value={formMatiere.icon}
                      onChange={e => setFormMatiere({...formMatiere, icon: e.target.value})}
                      placeholder="fas fa-network-wired" className="input-field" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Description</label>
                    <textarea rows={3} value={formMatiere.description}
                      onChange={e => setFormMatiere({...formMatiere, description: e.target.value})}
                      className="input-field" style={{ resize: 'vertical' }}
                      placeholder="Description optionnelle..." />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Créer la matière
                  </button>
                </form>
              </div>

              {/* Liste */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {matieres.map((m, i) => (
                  <div key={m.id} className="glass-card anim-fade-up"
                    style={{
                      padding: '14px 18px', animationDelay: `${i * 0.04}s`, opacity: 0,
                      display: 'flex', alignItems: 'center', gap: 14,
                    }}>
                    <div style={{
                      width: 36, height: 36,
                      background: 'rgba(77,124,254,0.15)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, fontSize: '0.9rem', color: 'var(--blue-electric)',
                    }}>
                      <i className={m.icon || 'fas fa-book'} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontWeight: 600, fontSize: '0.9rem', margin: 0,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {m.nom_matiere}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '2px 0 0' }}>
                        {m.niveau?.nom_level || m.niveau?.nom || '—'}
                      </p>
                    </div>
                    <button onClick={() => deleteMatiere(m.id)}
                      className="btn btn-danger btn-sm" style={{ flexShrink: 0 }}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── TAB CHAPITRES ── */}
          {tab === 'chapitres' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 24, alignItems: 'start' }}>
              <div className="glass-card anim-fade-up" style={{ padding: 24 }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '1rem', marginBottom: 20, color: 'var(--cyan)',
                }}>
                  ＋ Nouveau chapitre
                </h3>
                <form onSubmit={createChapitre} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="input-group">
                    <label className="input-label">Titre *</label>
                    <input type="text" required value={formChapitre.titre_chapitre}
                      onChange={e => setFormChapitre({...formChapitre, titre_chapitre: e.target.value})}
                      placeholder="Ex: Introduction aux réseaux" className="input-field" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Matière *</label>
                    <select required value={formChapitre.matiere_id}
                      onChange={e => setFormChapitre({...formChapitre, matiere_id: e.target.value})}
                      className="input-field" style={{ appearance: 'none' }}>
                      <option value="">— Choisir —</option>
                      {matieres.map(m => (
                        <option key={m.id} value={m.id}>{m.nom_matiere}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Ordre</label>
                    <input type="number" min={1} value={formChapitre.ordre_chapitre}
                      onChange={e => setFormChapitre({...formChapitre, ordre_chapitre: e.target.value})}
                      className="input-field" />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Créer le chapitre
                  </button>
                </form>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {chapitres.map((c, i) => (
                  <div key={c.id} className="glass-card anim-fade-up"
                    style={{
                      padding: '14px 18px', animationDelay: `${i * 0.04}s`, opacity: 0,
                      display: 'flex', alignItems: 'center', gap: 14,
                    }}>
                    <div style={{
                      width: 32, height: 32, flexShrink: 0,
                      background: 'rgba(0,212,232,0.12)',
                      border: '1px solid rgba(0,212,232,0.2)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                      color: 'var(--cyan)',
                    }}>
                      {c.ordre_chapitre}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontWeight: 600, fontSize: '0.9rem', margin: 0,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {c.titre_chapitre}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '2px 0 0' }}>
                        {c.matiere?.nom_matiere || '—'}
                      </p>
                    </div>
                    <button onClick={() => deleteChapitre(c.id)}
                      className="btn btn-danger btn-sm" style={{ flexShrink: 0 }}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── TAB UTILISATEURS ── */}
          {tab === 'users' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {users.map((u, i) => (
                <div key={u.id} className="glass-card anim-fade-up"
                  style={{
                    padding: '16px 20px', animationDelay: `${i * 0.04}s`, opacity: 0,
                    display: 'flex', alignItems: 'center', gap: 16,
                  }}>
                  <div style={{
                    width: 40, height: 40, flexShrink: 0,
                    background: u.role === 'admin'
                      ? 'linear-gradient(135deg, #c0392b, #ff6b6b)'
                      : 'linear-gradient(135deg, var(--blue-primary), var(--blue-electric))',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.85rem', color: 'white',
                  }}>
                    {u.name?.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: '0.92rem', margin: 0 }}>
                      {u.name}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '2px 0 0' }}>
                      {u.email}
                    </p>
                  </div>
                  <span className={`badge ${u.role === 'admin' ? 'badge-coral' : 'badge-blue'}`}>
                    {u.role}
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