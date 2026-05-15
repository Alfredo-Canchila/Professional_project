import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { Users, Plus, BookOpen, CheckCircle, Trash2, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';

interface Student { id: number; username: string; email: string; }
interface Lesson { id: number; title: string; unit?: number; }
interface Group { id: number; name: string; students: number[]; created_at: string; }
interface GroupAssignment { id: number; group: number; group_name: string; lesson: number; lesson_title: string; assigned_at: string; is_completed: boolean; }

type NotifType = { msg: string; type: 'success' | 'error' };

const CollaborativeWork: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [groupAssignments, setGroupAssignments] = useState<GroupAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [notif, setNotif] = useState<NotifType | null>(null);

  // New group form
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<number[]>([]);
  const [creatingGroup, setCreatingGroup] = useState(false);

  // New assignment form
  const [assignGroupId, setAssignGroupId] = useState<number | ''>('');
  const [assignLessonId, setAssignLessonId] = useState<number | ''>('');
  const [assigning, setAssigning] = useState(false);

  // UI
  const [expandedGroup, setExpandedGroup] = useState<number | null>(null);
  const [showGroupForm, setShowGroupForm] = useState(false);

  const notify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3500);
  };

  const load = async () => {
    try {
      const [stuRes, lesRes, grpRes, gaRes] = await Promise.all([
        api.get('/users/students/'),
        api.get('/learning/lessons/'),
        api.get('/learning/collaboration-groups/'),
        api.get('/learning/group-assignments/'),
      ]);
      setStudents(stuRes.data.results || stuRes.data);
      setLessons(lesRes.data.results || lesRes.data);
      setGroups(grpRes.data.results || grpRes.data);
      setGroupAssignments(gaRes.data.results || gaRes.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggleStudent = (id: number) => {
    setSelectedStudents(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleCreateGroup = async () => {
    if (!newGroupName.trim() || selectedStudents.length < 2) {
      notify('Ingresa nombre y selecciona al menos 2 estudiantes.', 'error');
      return;
    }
    setCreatingGroup(true);
    try {
      await api.post('/learning/collaboration-groups/', {
        name: newGroupName.trim(),
        students: selectedStudents,
      });
      notify('Grupo creado exitosamente ✅');
      setNewGroupName('');
      setSelectedStudents([]);
      setShowGroupForm(false);
      load();
    } catch {
      notify('Error al crear el grupo.', 'error');
    } finally {
      setCreatingGroup(false);
    }
  };

  const handleDeleteGroup = async (id: number) => {
    if (!confirm('¿Eliminar este grupo?')) return;
    try {
      await api.delete(`/learning/collaboration-groups/${id}/`);
      notify('Grupo eliminado.');
      load();
    } catch {
      notify('Error al eliminar.', 'error');
    }
  };

  const handleAssign = async () => {
    if (!assignGroupId || !assignLessonId) {
      notify('Selecciona grupo y actividad.', 'error');
      return;
    }
    setAssigning(true);
    try {
      await api.post('/learning/group-assignments/', {
        group: assignGroupId,
        lesson: assignLessonId,
      });
      notify('Actividad grupal asignada ✅');
      setAssignGroupId('');
      setAssignLessonId('');
      load();
    } catch {
      notify('Error al asignar actividad.', 'error');
    } finally {
      setAssigning(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={36} />
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Notification */}
      {notif && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl font-bold text-white text-sm transition-all animate-in slide-in-from-top-4 ${notif.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {notif.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Users size={22} />
            </span>
            Trabajo Colaborativo
          </h2>
          <p className="text-gray-400 mt-1 text-sm">Crea grupos de estudiantes y asígnales actividades grupales.</p>
        </div>
        <button
          onClick={() => setShowGroupForm(v => !v)}
          className="flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:-translate-y-0.5"
        >
          <Plus size={18} /> Nuevo Grupo
        </button>
      </div>

      {/* Create Group Form */}
      {showGroupForm && (
        <div className="soft-ui-box p-8 space-y-6 border border-indigo-100 animate-in slide-in-from-top-2 duration-200">
          <h3 className="text-lg font-bold text-gray-700">Crear Nuevo Grupo</h3>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">Nombre del Grupo</label>
            <input
              type="text"
              value={newGroupName}
              onChange={e => setNewGroupName(e.target.value)}
              placeholder="Ej. Grupo Alpha A1"
              className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-indigo-300 rounded-xl outline-none font-medium text-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-3">
              Seleccionar Estudiantes ({selectedStudents.length} seleccionados)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-64 overflow-y-auto pr-1">
              {students.map(s => (
                <button
                  key={s.id}
                  onClick={() => toggleStudent(s.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all font-medium text-sm ${
                    selectedStudents.includes(s.id)
                      ? 'border-indigo-400 bg-indigo-50 text-indigo-700'
                      : 'border-gray-100 bg-white text-gray-600 hover:border-indigo-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                    selectedStudents.includes(s.id) ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {s.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate">{s.username}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-4 pt-2">
            <button
              onClick={handleCreateGroup}
              disabled={creatingGroup}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all disabled:opacity-60"
            >
              {creatingGroup ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
              Crear Grupo
            </button>
            <button
              onClick={() => { setShowGroupForm(false); setSelectedStudents([]); setNewGroupName(''); }}
              className="px-6 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Assign Activity */}
      <div className="soft-ui-box p-8 space-y-6">
        <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2">
          <BookOpen size={20} className="text-indigo-500" /> Asignar Actividad Grupal
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">Grupo</label>
            <select
              value={assignGroupId}
              onChange={e => setAssignGroupId(Number(e.target.value) || '')}
              className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-indigo-300 rounded-xl outline-none font-medium text-gray-700"
            >
              <option value="">— Selecciona un grupo —</option>
              {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">Actividad / Lección</label>
            <select
              value={assignLessonId}
              onChange={e => setAssignLessonId(Number(e.target.value) || '')}
              className="w-full px-4 py-3 bg-background border-2 border-transparent focus:border-indigo-300 rounded-xl outline-none font-medium text-gray-700"
            >
              <option value="">— Selecciona una lección —</option>
              {lessons.map(l => <option key={l.id} value={l.id}>{l.title}</option>)}
            </select>
          </div>
        </div>
        <button
          onClick={handleAssign}
          disabled={assigning}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg hover:-translate-y-0.5 disabled:opacity-60"
        >
          {assigning ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
          Asignar Actividad
        </button>
      </div>

      {/* Groups List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Grupos Creados ({groups.length})</h3>
        {groups.length === 0 ? (
          <div className="soft-ui-box p-12 text-center text-gray-400 border-2 border-dashed border-gray-200">
            <Users size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-bold">No hay grupos creados aún.</p>
          </div>
        ) : (
          groups.map(g => {
            const gAssignments = groupAssignments.filter(ga => ga.group === g.id);
            const isOpen = expandedGroup === g.id;
            return (
              <div key={g.id} className="soft-ui-box overflow-hidden border border-gray-100">
                <div
                  className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedGroup(isOpen ? null : g.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black">
                      {g.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{g.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{g.students.length} estudiantes · {gAssignments.length} actividades</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={e => { e.stopPropagation(); handleDeleteGroup(g.id); }}
                      className="w-8 h-8 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 flex items-center justify-center transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                    {isOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                  </div>
                </div>
                {isOpen && (
                  <div className="border-t border-gray-100 p-5 bg-gray-50 space-y-4 animate-in slide-in-from-top-1 duration-150">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Miembros</p>
                      <div className="flex flex-wrap gap-2">
                        {g.students.map(sid => {
                          const stu = students.find(s => s.id === sid);
                          return stu ? (
                            <span key={sid} className="px-3 py-1.5 bg-white border border-indigo-100 text-indigo-700 font-bold text-xs rounded-lg shadow-sm">
                              {stu.username}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </div>
                    {gAssignments.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Actividades Asignadas</p>
                        <div className="space-y-2">
                          {gAssignments.map(ga => (
                            <div key={ga.id} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                              <BookOpen size={14} className="text-indigo-500 flex-shrink-0" />
                              <span className="font-medium text-sm text-gray-700 flex-1">{ga.lesson_title}</span>
                              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${ga.is_completed ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                                {ga.is_completed ? 'Completado' : 'Pendiente'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default CollaborativeWork;
