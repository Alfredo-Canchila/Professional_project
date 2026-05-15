import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { MessageCircle, Plus, Calendar, Clock, Link as LinkIcon, Users, Loader2, Trash2, BookOpen } from 'lucide-react';

interface Club {
  id: number;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  meeting_link: string;
  level_required: string;
  max_participants: number;
  teacher_name: string;
}

const SUGGESTED_TOPICS = [
  { emoji: '☀️', title: 'My Daily Routine', level: 'A1' },
  { emoji: '🎬', title: 'My Favorite Movie', level: 'A1' },
  { emoji: '🍕', title: 'My Favorite Food', level: 'A1' },
  { emoji: '👨‍👩‍👧', title: 'My Family', level: 'A1' },
  { emoji: '🏖️', title: 'My Ideal Vacation', level: 'A2' },
  { emoji: '🎵', title: 'Music I Love', level: 'A2' },
  { emoji: '🛒', title: 'Shopping Experiences', level: 'A2' },
  { emoji: '🌍', title: 'My Hometown', level: 'A2' },
];

type Notif = { msg: string; type: 'success' | 'error' };

const ConversationClubs: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);
  const [notif, setNotif] = useState<Notif | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    meeting_link: '',
    level_required: 'A1',
    max_participants: 10,
  });

  const notify = (msg: string, type: Notif['type'] = 'success') => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3500);
  };

  const load = async () => {
    try {
      const res = await api.get('/scheduling/conversation-clubs/');
      setClubs(res.data.results || res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleFieldChange = (field: string, value: string | number) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const applyTopic = (topic: typeof SUGGESTED_TOPICS[0]) => {
    setForm(prev => ({
      ...prev,
      title: `Conversation Club: ${topic.title}`,
      description: `Join us for an engaging conversation session about "${topic.title}". This session is perfect for level ${topic.level} students to practice speaking in a fun, relaxed environment.`,
      level_required: topic.level,
    }));
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.start_time || !form.end_time || !form.meeting_link) {
      notify('Completa todos los campos requeridos.', 'error');
      return;
    }
    setSaving(true);
    try {
      await api.post('/scheduling/conversation-clubs/', form);
      notify('Club de conversación creado ✅');
      setForm({ title: '', description: '', start_time: '', end_time: '', meeting_link: '', level_required: 'A1', max_participants: 10 });
      setShowForm(false);
      load();
    } catch {
      notify('Error al crear el club.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este club?')) return;
    try {
      await api.delete(`/scheduling/conversation-clubs/${id}/`);
      notify('Club eliminado.');
      load();
    } catch {
      notify('Error al eliminar.', 'error');
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={36} />
    </div>
  );

  const upcoming = clubs.filter(c => new Date(c.start_time) >= new Date());
  const past = clubs.filter(c => new Date(c.start_time) < new Date());

  return (
    <div className="space-y-8">
      {notif && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl font-bold text-white text-sm animate-in slide-in-from-top-4 ${notif.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {notif.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <MessageCircle size={22} />
            </span>
            Clubes de Conversación
          </h2>
          <p className="text-gray-400 mt-1 text-sm">Programa sesiones de conversación grupal para tus estudiantes.</p>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg hover:-translate-y-0.5"
        >
          <Plus size={18} /> Nuevo Club
        </button>
      </div>

      {/* Suggested Topics */}
      <div className="soft-ui-box p-6">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">💡 Temas Sugeridos — Click para usar</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {SUGGESTED_TOPICS.map((t, i) => (
            <button
              key={i}
              onClick={() => applyTopic(t)}
              className="flex flex-col items-start gap-1 p-4 rounded-xl border-2 border-transparent bg-white hover:border-emerald-300 hover:bg-emerald-50 transition-all text-left group shadow-sm hover:shadow"
            >
              <span className="text-2xl">{t.emoji}</span>
              <span className="font-bold text-gray-700 text-sm group-hover:text-emerald-700 transition-colors">{t.title}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${t.level === 'A1' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                {t.level}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Create Form */}
      {showForm && (
        <div className="soft-ui-box p-8 border border-emerald-100 animate-in slide-in-from-top-2 duration-200">
          <h3 className="text-lg font-bold text-gray-700 mb-6">Programar Club de Conversación</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-600 mb-2">Título del Club *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => handleFieldChange('title', e.target.value)}
                  placeholder="Ej. Conversation Club: My Daily Routine"
                  className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Fecha y Hora de Inicio *</label>
                <input
                  type="datetime-local"
                  value={form.start_time}
                  onChange={e => handleFieldChange('start_time', e.target.value)}
                  className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Fecha y Hora de Fin *</label>
                <input
                  type="datetime-local"
                  value={form.end_time}
                  onChange={e => handleFieldChange('end_time', e.target.value)}
                  className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Enlace de Reunión *</label>
                <input
                  type="url"
                  value={form.meeting_link}
                  onChange={e => handleFieldChange('meeting_link', e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-600 mb-2">Nivel</label>
                  <select
                    value={form.level_required}
                    onChange={e => handleFieldChange('level_required', e.target.value)}
                    className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-600 mb-2">Máx. Participantes</label>
                  <input
                    type="number"
                    min={2}
                    max={30}
                    value={form.max_participants}
                    onChange={e => handleFieldChange('max_participants', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-600 mb-2">Descripción</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={e => handleFieldChange('description', e.target.value)}
                  placeholder="Describe el tema y los objetivos del club..."
                  className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-emerald-300 rounded-xl outline-none font-medium text-gray-700 resize-none"
                />
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg hover:-translate-y-0.5 disabled:opacity-60"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Calendar size={16} />}
                Publicar Club
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Upcoming Clubs */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">
          Próximos Clubes ({upcoming.length})
        </h3>
        {upcoming.length === 0 ? (
          <div className="soft-ui-box p-12 text-center text-gray-400 border-2 border-dashed border-gray-200">
            <MessageCircle size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-bold">No hay clubes programados.</p>
          </div>
        ) : (
          upcoming.map(c => <ClubCard key={c.id} club={c} onDelete={handleDelete} />)
        )}
      </div>

      {/* Past Clubs */}
      {past.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-500">Clubes Pasados ({past.length})</h3>
          {past.map(c => <ClubCard key={c.id} club={c} onDelete={handleDelete} past />)}
        </div>
      )}
    </div>
  );
};

const ClubCard: React.FC<{ club: Club; onDelete: (id: number) => void; past?: boolean }> = ({ club, onDelete, past }) => {
  const start = new Date(club.start_time);
  const end = new Date(club.end_time);

  return (
    <div className={`soft-ui-box p-6 flex flex-col md:flex-row md:items-center gap-5 border transition-all hover:shadow-lg ${past ? 'opacity-60 border-gray-100' : 'border-transparent hover:border-emerald-100'}`}>
      {/* Date block */}
      <div className={`flex-shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-extrabold shadow-sm ${past ? 'bg-gray-100 text-gray-500' : 'bg-emerald-600 text-white'}`}>
        <span className="text-2xl leading-none">{start.getDate()}</span>
        <span className="text-xs uppercase tracking-widest">{start.toLocaleString('es', { month: 'short' })}</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${club.level_required === 'A1' ? 'bg-blue-100 text-blue-600' : club.level_required === 'A2' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
            {club.level_required}
          </span>
          {past && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">Finalizado</span>}
        </div>
        <h4 className="font-extrabold text-gray-800 text-lg leading-tight">{club.title}</h4>
        {club.description && <p className="text-gray-400 text-sm mt-1 line-clamp-1">{club.description}</p>}
        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Clock size={12} /> {start.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })} – {end.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</span>
          <span className="flex items-center gap-1"><Users size={12} /> Máx. {club.max_participants}</span>
        </div>
      </div>

      <div className="flex gap-3 flex-shrink-0">
        {!past && (
          <a
            href={club.meeting_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-all"
          >
            <LinkIcon size={14} /> Unirse
          </a>
        )}
        <button
          onClick={() => onDelete(club.id)}
          className="w-10 h-10 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 flex items-center justify-center transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

export default ConversationClubs;
