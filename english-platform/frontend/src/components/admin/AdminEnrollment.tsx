import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { UserPlus, Save, Loader2, Edit2, Trash2, X, RefreshCw } from 'lucide-react';

const AdminEnrollment: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [students, setStudents] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const initialForm = {
    username: '',
    password: '',
    email: '',
    first_name: '',
    last_name: '',
    phone_number: '',
    address: '',
    age: '',
    role: 'STUDENT',
  };

  const [formData, setFormData] = useState(initialForm);

  const fetchStudents = async () => {
    setFetchLoading(true);
    try {
      const response = await api.get('/users/manage/');
      setStudents(response.data.results || response.data);
    } catch (err) {
      console.error('Error fetching students', err);
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEdit = (student: any) => {
    setEditingId(student.id);
    setFormData({
      username: student.username,
      password: '',
      email: student.email || '',
      first_name: student.first_name || '',
      last_name: student.last_name || '',
      phone_number: student.phone_number || '',
      address: student.address || '',
      age: student.age || '',
      role: student.role || 'STUDENT',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
    setSuccessMsg('');
    setErrorMsg('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Seguro que deseas eliminar este estudiante? Esta acción no se puede deshacer.")) return;
    
    try {
      await api.delete(`/users/manage/${id}/`);
      setSuccessMsg('Estudiante eliminado correctamente.');
      fetchStudents();
    } catch (err) {
      console.error(err);
      setErrorMsg('Error al eliminar el estudiante.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    const payload: any = { ...formData };
    if (payload.age === '') payload.age = null;
    if (editingId && !payload.password) {
      delete payload.password;
    }

    try {
      if (editingId) {
        await api.patch(`/users/manage/${editingId}/`, payload);
        setSuccessMsg('¡Estudiante actualizado con éxito!');
      } else {
        await api.post('/users/manage/', payload);
        setSuccessMsg('¡Estudiante matriculado con éxito!');
      }
      setFormData(initialForm);
      setEditingId(null);
      fetchStudents();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.response?.data?.detail || 'Error al guardar los datos. Verifica que el usuario no exista.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="soft-ui-box p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <UserPlus className="text-secondary" size={28} />
            <h2 className="text-2xl font-black text-gray-800">
              {editingId ? 'Editar Estudiante' : 'Matricular Nuevo Estudiante'}
            </h2>
          </div>
          {editingId && (
            <button onClick={handleCancelEdit} className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2 font-bold">
              <X size={18} /> Cancelar Edición
            </button>
          )}
        </div>
        
        {successMsg && <div className="p-4 mb-6 bg-green-50 text-green-700 font-bold rounded-xl border border-green-200">{successMsg}</div>}
        {errorMsg && <div className="p-4 mb-6 bg-red-50 text-red-700 font-bold rounded-xl border border-red-200">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Usuario del Sistema *</label>
              <input required type="text" name="username" value={formData.username} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="ej. juan.perez" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">{editingId ? 'Nueva Contraseña (Opcional)' : 'Contraseña Temporal *'}</label>
              <input required={!editingId} type="text" name="password" value={formData.password} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder={editingId ? "Dejar en blanco para no cambiar" : "Contraseña segura"} />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Nombres *</label>
              <input required type="text" name="first_name" value={formData.first_name} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="Nombres" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Apellidos *</label>
              <input required type="text" name="last_name" value={formData.last_name} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="Apellidos" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Correo Electrónico (Email)</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="correo@ejemplo.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Teléfono / Celular</label>
              <input type="text" name="phone_number" value={formData.phone_number} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="+57 300 000 0000" />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-500 mb-2">Dirección de Residencia</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="Calle/Carrera/Apartamento..." />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Edad</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium" placeholder="Edad del alumno" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">Tipo de Rol</label>
              <select name="role" value={formData.role} onChange={handleChange} className="w-full p-4 soft-ui-inset bg-background rounded-xl outline-none focus:ring-2 focus:ring-primary-400 font-medium text-gray-700">
                <option value="STUDENT">Estudiante (Alumno A1/A2)</option>
                <option value="TEACHER">Docente</option>
                <option value="ADMIN">Administrador</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="mt-8 w-full md:w-auto px-8 py-4 bg-primary-600 text-white font-extrabold rounded-xl hover:bg-primary-700 hover:-translate-y-1 shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            {loading ? 'Procesando...' : (editingId ? 'Guardar Cambios' : 'Matricular Estudiante')}
          </button>
        </form>
      </div>

      <div className="soft-ui-box p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
            Directorio de Estudiantes
            {fetchLoading && <Loader2 className="animate-spin text-primary-400" size={16} />}
          </h2>
          <button onClick={fetchStudents} className="p-2 soft-ui-button rounded-xl text-gray-500 hover:text-primary-600">
            <RefreshCw size={18} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-sm">
                <th className="pb-3 px-2 font-bold">Usuario</th>
                <th className="pb-3 px-2 font-bold">Nombre Completo</th>
                <th className="pb-3 px-2 font-bold">Rol</th>
                <th className="pb-3 px-2 font-bold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {students.map((st) => (
                <tr key={st.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-2 font-bold text-gray-800">{st.username}</td>
                  <td className="py-4 px-2 text-gray-600">{st.first_name} {st.last_name}</td>
                  <td className="py-4 px-2">
                    <span className="px-3 py-1 bg-primary-50 text-primary-600 font-bold text-xs rounded-full">
                      {st.role}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(st)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="Editar Estudiante"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(st.id)}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Eliminar Estudiante"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {students.length === 0 && !fetchLoading && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-400 font-medium">No hay estudiantes registrados o hubo un error al cargar.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminEnrollment;
