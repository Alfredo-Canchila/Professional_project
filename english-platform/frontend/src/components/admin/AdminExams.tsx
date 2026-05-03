import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Award, Download, Loader2, CheckCircle, XCircle } from 'lucide-react';

const AdminExams: React.FC = () => {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await api.get('/learning/exam-submissions/');
        setSubmissions(response.data.results || response.data);
      } catch (err) {
        console.error('Error fetching exam submissions', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, []);

  const downloadJSON = (sub: any) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sub, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `exam_result_${sub.student}_${sub.id}.json`);
    dlAnchorElem.click();
  };

  return (
    <div className="space-y-10">
      <div className="soft-ui-box p-8">
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-secondary" size={28} />
          <h2 className="text-2xl font-black text-gray-800">Resultados de Exámenes</h2>
        </div>
        
        <p className="text-gray-500 mb-8 font-medium">Revisa las evaluaciones finales (Exámenes de Unidad) presentados por los estudiantes y descarga el JSON con la retroalimentación detallada.</p>

        {loading ? (
          <div className="flex justify-center p-10"><Loader2 className="animate-spin text-primary-500" size={32} /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-sm">
                  <th className="pb-3 px-2 font-bold">Estudiante ID</th>
                  <th className="pb-3 px-2 font-bold">Examen ID</th>
                  <th className="pb-3 px-2 font-bold">Puntaje</th>
                  <th className="pb-3 px-2 font-bold">Estado</th>
                  <th className="pb-3 px-2 font-bold">Fecha</th>
                  <th className="pb-3 px-2 font-bold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-2 font-bold text-gray-800">{sub.student}</td>
                    <td className="py-4 px-2 text-gray-600">Examen {sub.exam}</td>
                    <td className="py-4 px-2">
                       <span className={`font-black ${sub.passed ? 'text-green-600' : 'text-red-500'}`}>{sub.score}%</span>
                    </td>
                    <td className="py-4 px-2">
                      {sub.passed ? (
                        <span className="flex items-center gap-1 text-green-600 font-bold text-xs"><CheckCircle size={14} /> Aprobado</span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-500 font-bold text-xs"><XCircle size={14} /> Reprobado</span>
                      )}
                    </td>
                    <td className="py-4 px-2 text-gray-500 text-sm">{new Date(sub.submitted_at).toLocaleDateString()}</td>
                    <td className="py-4 px-2 text-right">
                      <button 
                        onClick={() => downloadJSON(sub)}
                        className="px-4 py-2 bg-primary-50 text-primary-600 rounded-xl font-bold hover:bg-primary-100 flex items-center justify-center gap-2 ml-auto"
                        title="Descargar JSON"
                      >
                        <Download size={16} /> JSON
                      </button>
                    </td>
                  </tr>
                ))}
                {submissions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400 font-medium">No se han realizado exámenes todavía.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminExams;
