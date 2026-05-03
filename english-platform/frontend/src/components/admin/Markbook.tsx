import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { BookOpen, UserCircle, Flame, Clock } from 'lucide-react';
import { ProgressRing } from '../ui/ProgressRing';

const Markbook: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('/users/manage/');
        setStudents(response.data.results || response.data);
      } catch (err) {
        console.error('Error fetching students', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-400 font-bold animate-pulse">Loading Markbook data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="text-primary-600" size={28} />
        <h2 className="text-2xl font-black text-gray-800">Global Markbook</h2>
        <span className="ml-4 bg-primary-100 text-primary-700 text-sm font-bold px-3 py-1 rounded-full">
          {students.length} Students
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map(student => (
          <div key={student.id} className="soft-ui-box p-6 hover:-translate-y-1 transition-transform border border-transparent hover:border-primary-200 flex flex-col gap-4">
            
            <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center font-bold text-gray-500 soft-ui-inset border-2 border-white">
                 {student.avatar_url ? <img src={student.avatar_url} alt="pic" className="w-full h-full object-cover" /> : <UserCircle size={28} />}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg leading-tight">
                  {student.first_name || student.last_name ? `${student.first_name} ${student.last_name}` : student.username}
                </h3>
                <p className="text-sm font-medium text-gray-400">{student.email || 'No email provided'}</p>
              </div>
            </div>

            <div className="flex justify-between items-center px-2 py-2">
               <div className="flex flex-col items-center">
                  <ProgressRing progress={0 /* We would query enrollments for exact %, for now placeholder or use XP */} size={50} strokeWidth={6} />
                  <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">A1 Progress</span>
               </div>
               
               <div className="flex flex-col items-end gap-2">
                 <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                    <Flame size={14} className="text-orange-500" />
                    <span className="text-sm font-bold text-gray-700">{student.streak_count} Streak</span>
                 </div>
                 <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                    <Clock size={14} className="text-secondary" />
                    <span className="text-sm font-bold text-gray-700">{student.xp_points} XP</span>
                 </div>
               </div>
            </div>

            {/* Extra Info */}
            <div className="mt-auto pt-3 border-t border-gray-100 text-xs font-semibold text-gray-500 flex justify-between">
              <span>{student.phone_number || 'No phone'}</span>
              <span>Age: {student.age || 'N/A'}</span>
            </div>

          </div>
        ))}
        {students.length === 0 && (
          <div className="col-span-full p-8 text-center text-gray-400 font-bold soft-ui-box">No students enrolled yet.</div>
        )}
      </div>
    </div>
  );
};

export default Markbook;
