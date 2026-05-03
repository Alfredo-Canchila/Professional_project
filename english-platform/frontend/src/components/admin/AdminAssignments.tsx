import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { BookOpen, Save, Loader2, CheckCircle, Clock } from 'lucide-react';

const AdminAssignments: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [students, setStudents] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    student: '',
    lesson: '',
    due_date: '',
  });

  const fetchData = async () => {
    setFetchLoading(true);
    try {
      const [studentsRes, lessonsRes, assignmentsRes] = await Promise.all([
        api.get('/users/manage/'),
        api.get('/learning/lessons/'),
        api.get('/learning/assignments/')
      ]);
      setStudents(studentsRes.data.results || studentsRes.data);
      setLessons(lessonsRes.data.results || lessonsRes.data);
      setAssignments(assignmentsRes.data.results || assignmentsRes.data);
    } catch (err) {
      console.error('Error fetching assignment data', err);
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const payload: any = {
        student: parseInt(formData.student),
        lesson: parseInt(formData.lesson),
      };
      if (formData.due_date) {
        // Due date requires ISO string if datetime, form gives YYYY-MM-DD
        payload.due_date = new Date(formData.due_date).toISOString();
      }
      
      await api.post('/learning/assignments/', payload);
      setSuccessMsg('¡Actividad asignada con éxito!');
      setFormData({ student: '', lesson: '', due_date: '' });
      fetchData(); // refresh list
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Error al asignar la actividad. Verifica los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="soft-ui-box p-8">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="text-secondary" size={28} />
          <h2 className="text-2xl font-black text-gray-800">Asignar Nueva Tarea / Lección</h2>
        </div>
        
        {successMsg && <div className="p-4 mb-6 bg-green-50 text-green-700 font-bold rounded-xl border border-green-200">{successMsg}</div>}
        {errorMsg && <div className="p-4 mb-6 bg-red-50 text-red-700 font-bold rounded-xl border border-red-200">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2">Estudiante *</label>
            <select required name="student" value={formData.student} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium">
              <option value="">-- Seleccionar Estudiante --</option>
              {students.map((st) => (
                <option key={st.id} value={st.id}>{st.first_name} {st.last_name} ({st.username})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2">Lección / Tema *</label>
            <select required name="lesson" value={formData.lesson} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium">
              <option value="">-- Seleccionar Lección --</option>
              {lessons.map((ls) => (
                <option key={ls.id} value={ls.id}>{ls.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2">Fecha Límite (Opcional)</label>
            <input type="date" name="due_date" value={formData.due_date} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" />
          </div>
          <div className="md:col-span-3 mt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="px-8 py-4 bg-primary-600 text-white font-extrabold rounded-xl hover:bg-primary-700 hover:-translate-y-1 shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              Asignar Actividad
            </button>
          </div>
        </form>
      </div>

      <div className="soft-ui-box p-8">
        <h2 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
          Historial de Asignaciones
          {fetchLoading && <Loader2 className="animate-spin text-primary-400" size={16} />}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-sm">
                <th className="pb-3 px-2 font-bold">Estudiante</th>
                <th className="pb-3 px-2 font-bold">Actividad / Lección</th>
                <th className="pb-3 px-2 font-bold">Fecha Asignada</th>
                <th className="pb-3 px-2 font-bold">Fecha Límite</th>
                <th className="pb-3 px-2 font-bold">Estado</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((asg) => (
                <tr key={asg.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-4 px-2 font-bold text-gray-800">
                    {/* If we have nested serializers, we can show details. Otherwise IDs. Assuming we nested 'student_details' or similar, but for now fallback to ID if no detail */}
                    {asg.student_details?.username || `ID Estudiante: ${asg.student}`}
                  </td>
                  <td className="py-4 px-2 text-gray-600">{asg.lesson_details?.title || `ID Lección: ${asg.lesson}`}</td>
                  <td className="py-4 px-2 text-gray-500 text-sm">{new Date(asg.assigned_at).toLocaleDateString()}</td>
                  <td className="py-4 px-2 text-gray-500 text-sm">{asg.due_date ? new Date(asg.due_date).toLocaleDateString() : '-'}</td>
                  <td className="py-4 px-2">
                    {asg.is_completed ? (
                      <span className="flex items-center gap-1 text-green-600 font-bold text-xs"><CheckCircle size={14} /> Completado</span>
                    ) : (
                      <span className="flex items-center gap-1 text-orange-500 font-bold text-xs"><Clock size={14} /> Pendiente</span>
                    )}
                  </td>
                </tr>
              ))}
              {assignments.length === 0 && !fetchLoading && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400 font-medium">No se han realizado asignaciones.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAssignments;
