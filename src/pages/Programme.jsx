import { useState, useEffect } from 'react';
import { programmeService, coursService } from '../services/api';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';

const TYPES = [
  { value: 'cours',    label: 'Cours',    color: 'var(--blue-electric)', bg: 'rgba(77,124,254,0.15)' },
  { value: 'examen',   label: 'Examen',   color: 'var(--coral)',         bg: 'rgba(255,107,107,0.15)' },
  { value: 'revision', label: 'Révision', color: 'var(--gold)',          bg: 'rgba(240,192,64,0.15)' },
  { value: 'projet',   label: 'Projet',   color: 'var(--cyan)',          bg: 'rgba(0,212,232,0.15)' },
  { value: 'autre',    label: 'Autre',    color: 'var(--text-muted)',    bg: 'rgba(255,255,255,0.08)' },
];

function getType(value) {
  return TYPES.find(t => t.value === value) || TYPES[4];
}

export default function Programme() {
  const [evenements, setEvenements] = useState([]);
  const [matieres, setMatieres]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [showForm, setShowForm]     = useState(false);
  const [form, setForm]             = useState({
    titre: '', type: 'cours', date_debut: '',
    date_fin: '', matiere_id: '', description: '',
  });

  useEffect(() => {
    Promise.all([
      programmeService.getAll(),
      coursService.getAll(),
    ]).then(([evRes, coursRes]) => {
      setEvenements(evRes.data);
      const allMatieres = coursRes.data.flatMap(n => n.matieres || []);
      setMatieres(allMatieres);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await programmeService.create(form);
      setEvenements(prev => [...prev, res.data.evenement]);
      setShowForm(false);
      setForm({ titre: '', type: 'cours', date_debut: '', date_fin: '', matiere_id: '', description: '' });
    } catch (err) {
      alert('Erreur lors de la création');
    }
  };

  const toggleTermine = async (ev) => {
    try {
      const res = await programmeService.update(ev.id, { est_termine: !ev.est_termine });
      setEvenements(prev => prev.map(e => e.id === ev.id ? res.data.evenement : e));
    } catch {}
  };

  const supprimer = async (id) => {
    if (!confirm('Supprimer cet événement ?')) return;
    try {
      await programmeService.delete(id);
      setEvenements(prev => prev.filter(e => e.id !== id));
    } catch {}
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
  }) : '';

  const stats = {
    total:    evenements.length,
    termines: evenements.filter(e => e.est_termine).length,
    examens:  evenements.filter(e => e.type === 'examen').length,
    aVenir:   evenements.filter(e => !e.est_termine && new Date(e.date_debut) > new Date()).length,
  };

  if (loading) return (
    <div className="loading-screen"><div className="spinner" /></div>
  );

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <Navbar />

      <div className="page-wrapper">
        <div className="container" style={{ paddingTop: 40, paddingBottom: 64 }}>

          {/* Header */}
          <div className="anim-fade-up" style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 16,
          }}>
            <div>
              <span className="badge badge-green" style={{ marginBottom: 12 }}>▦ Programme</span>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                letterSpacing: '-0.5px',
              }}>
                Mon planning
              </h1>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn btn-primary"
            >
              {showForm ? '✕ Annuler' : '+ Ajouter un événement'}
            </button>
          </div>

          {/* Stats */}
          <div className="anim-fade-up delay1" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 14, marginBottom: 32,
          }}>
            {[
              { label: 'Total', value: stats.total,    color: 'var(--blue-electric)', icon: '▦' },
              { label: 'Terminés', value: stats.termines, color: 'var(--green-neon)',  icon: '✓' },
              { label: 'Examens', value: stats.examens,  color: 'var(--coral)',        icon: '!' },
              { label: 'À venir', value: stats.aVenir,   color: 'var(--gold)',         icon: '◷' },
            ].map((stat, i) => (
              <div key={i} className="glass-card" style={{ padding: '18px 20px' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', marginBottom: 8,
                }}>
                  <span style={{
                    fontSize: '0.72rem', color: 'var(--text-muted)',
                    textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600,
                  }}>
                    {stat.label}
                  </span>
                  <span style={{ color: stat.color, fontSize: '1rem' }}>{stat.icon}</span>
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: '1.8rem', color: stat.color,
                }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Formulaire */}
          {showForm && (
            <div className="glass-card anim-scale" style={{ padding: 28, marginBottom: 28 }}>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '1.1rem', marginBottom: 20,
              }}>
                Nouvel événement
              </h3>
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 16, marginBottom: 16,
                }}>
                  {/* Titre */}
                  <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="input-label">Titre *</label>
                    <input type="text" value={form.titre} required
                      onChange={e => setForm({...form, titre: e.target.value})}
                      placeholder="Ex: Examen Réseaux" className="input-field" />
                  </div>

                  {/* Type */}
                  <div className="input-group">
                    <label className="input-label">Type *</label>
                    <select value={form.type}
                      onChange={e => setForm({...form, type: e.target.value})}
                      className="input-field"
                      style={{ appearance: 'none' }}>
                      {TYPES.map(t => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Matière */}
                  <div className="input-group">
                    <label className="input-label">Matière</label>
                    <select value={form.matiere_id}
                      onChange={e => setForm({...form, matiere_id: e.target.value})}
                      className="input-field"
                      style={{ appearance: 'none' }}>
                      <option value="">— Aucune matière —</option>
                      {matieres.map(m => (
                        <option key={m.id} value={m.id}>{m.nom_matiere}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date début */}
                  <div className="input-group">
                    <label className="input-label">Date début *</label>
                    <input type="datetime-local" value={form.date_debut} required
                      onChange={e => setForm({...form, date_debut: e.target.value})}
                      className="input-field" />
                  </div>

                  {/* Date fin */}
                  <div className="input-group">
                    <label className="input-label">Date fin</label>
                    <input type="datetime-local" value={form.date_fin}
                      onChange={e => setForm({...form, date_fin: e.target.value})}
                      className="input-field" />
                  </div>

                  {/* Description */}
                  <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="input-label">Description</label>
                    <textarea value={form.description} rows={3}
                      onChange={e => setForm({...form, description: e.target.value})}
                      placeholder="Notes supplémentaires..."
                      className="input-field" style={{ resize: 'vertical' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-primary">
                    Créer l'événement
                  </button>
                  <button type="button" onClick={() => setShowForm(false)}
                    className="btn btn-ghost">
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Liste événements */}
          {evenements.length === 0 ? (
            <div className="glass-card" style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>▦</div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '1.2rem', marginBottom: 8,
              }}>
                Aucun événement planifié
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Ajoute des événements pour organiser tes révisions
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {evenements
                .sort((a, b) => new Date(a.date_debut) - new Date(b.date_debut))
                .map((ev, i) => {
                  const type = getType(ev.type);
                  return (
                    <div
                      key={ev.id}
                      className="glass-card anim-fade-up"
                      style={{
                        padding: '16px 20px',
                        animationDelay: `${i * 0.04}s`, opacity: 0,
                        display: 'flex', alignItems: 'center', gap: 16,
                        opacity: ev.est_termine ? 0.6 : 1,
                        borderLeft: `3px solid ${type.color}`,
                      }}
                    >
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleTermine(ev)}
                        style={{
                          width: 24, height: 24, flexShrink: 0,
                          borderRadius: '50%',
                          border: `2px solid ${ev.est_termine ? 'var(--green-neon)' : 'var(--border-subtle)'}`,
                          background: ev.est_termine ? 'var(--green-neon)' : 'transparent',
                          cursor: 'pointer', transition: 'var(--transition)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'white', fontSize: '0.7rem', fontWeight: 700,
                        }}
                      >
                        {ev.est_termine && '✓'}
                      </button>

                      {/* Infos */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 8,
                          marginBottom: 4, flexWrap: 'wrap',
                        }}>
                          <span style={{
                            fontFamily: 'var(--font-display)', fontWeight: 700,
                            fontSize: '0.95rem',
                            textDecoration: ev.est_termine ? 'line-through' : 'none',
                            color: ev.est_termine ? 'var(--text-muted)' : 'var(--text-primary)',
                          }}>
                            {ev.titre}
                          </span>
                          <span style={{
                            fontSize: '0.72rem', fontWeight: 600,
                            color: type.color, background: type.bg,
                            padding: '2px 8px', borderRadius: 'var(--radius-full)',
                          }}>
                            {type.label}
                          </span>
                        </div>
                        <p style={{
                          fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0,
                        }}>
                          {formatDate(ev.date_debut)}
                          {ev.date_fin && ` → ${formatDate(ev.date_fin)}`}
                          {ev.matiere?.nom_matiere && ` · ${ev.matiere.nom_matiere}`}
                        </p>
                      </div>

                      {/* Supprimer */}
                      <button
                        onClick={() => supprimer(ev.id)}
                        className="btn btn-danger btn-sm"
                        style={{ flexShrink: 0 }}
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}