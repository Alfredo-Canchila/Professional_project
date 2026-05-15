import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import api from '../utils/api';
import { 
  Users, 
  Star, 
  Calendar, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  ExternalLink,
  Plus,
  BookOpen,
  UserPlus,
  LayoutDashboard,
  Users2,
  MessageCircle
} from 'lucide-react';
import AdminEnrollment from '../components/admin/AdminEnrollment';
import Markbook from '../components/admin/Markbook';
import AdminAssignments from '../components/admin/AdminAssignments';
import AdminExams from '../components/admin/AdminExams';
import CollaborativeWork from '../components/admin/CollaborativeWork';
import ConversationClubs from '../components/admin/ConversationClubs';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'enroll' | 'assignments' | 'exams' | 'markbook' | 'collaborative' | 'clubs'>('overview');
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalClasses: 0,
    avgRating: 5.0,
    activeStudents: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/scheduling/bookings/');
        const data = response.data.results || response.data;
        setBookings(data);
        
        // Calculate basic stats
        setStats({
          totalClasses: data.filter((b: any) => b.status === 'COMPLETED').length,
          avgRating: user?.rating || 5.0,
          activeStudents: new Set(data.map((b: any) => b.student)).size
        });
      } catch (err) {
        console.error('Error fetching teacher data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const upcomingBookings = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'PENDING');

  if (loading) return <div className="p-10 text-center"><p className="text-gray-400 font-bold animate-pulse">Loading Your Teacher Dashboard...</p></div>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header */}
        <header className="flex justify-between items-end">
          <div>
            <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-primary-600 font-bold mb-4 transition-colors group text-sm">
              <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
              Back to Student Dashboard
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight leading-none">
              Teacher Dashboard
            </h1>
            <p className="text-gray-500 mt-4 text-lg">Hello, {user?.username}. Ready for your next class?</p>
          </div>
          <Link 
            to="/teacher/availability" 
            className="soft-ui-box px-6 py-4 bg-primary-600 text-white font-bold hover:bg-primary-700 transition-all flex items-center gap-2 shadow-lg hover:-translate-y-1"
          >
            <Plus size={20} />
            Manage Availability
          </Link>
        </header>

        {/* Tab Navigation */}
        {(user?.role === 'ADMIN' || user?.role === 'TEACHER') && (
            <div className="flex bg-gray-100 p-2 rounded-2xl gap-2 font-bold mb-8 w-max mx-auto shadow-inner">
              <button onClick={() => setActiveTab('overview')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'overview' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                 <LayoutDashboard size={18} /> Overview
              </button>
              <button onClick={() => setActiveTab('enroll')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'enroll' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                 <UserPlus size={18} /> Estudiantes
              </button>
              <button onClick={() => setActiveTab('assignments')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'assignments' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                 <BookOpen size={18} /> Asignaciones
              </button>
              <button onClick={() => setActiveTab('exams')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'exams' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                 <BookOpen size={18} /> Exámenes
              </button>
              <button onClick={() => setActiveTab('markbook')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'markbook' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                 <BookOpen size={18} /> Markbook
              </button>
              <button onClick={() => setActiveTab('collaborative')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'collaborative' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-indigo-500'}`}>
                 <Users2 size={18} /> Trabajo Colaborativo
              </button>
              <button onClick={() => setActiveTab('clubs')} className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${activeTab === 'clubs' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400 hover:text-emerald-500'}`}>
                 <MessageCircle size={18} /> Clubes de Conversación
              </button>
              <Link to="/modules?level=A1" className="px-6 py-3 rounded-xl flex items-center gap-2 transition-all text-gray-400 hover:text-primary-600">
                 <BookOpen size={18} /> Ver A1
              </Link>
              <Link to="/modules?level=A2" className="px-6 py-3 rounded-xl flex items-center gap-2 transition-all text-gray-400 hover:text-secondary">
                 <BookOpen size={18} /> Ver A2
              </Link>
            </div>
        )}

        {activeTab === 'overview' && (
          <>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="soft-ui-box p-8 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center soft-ui-inset">
              <Users size={32} />
            </div>
            <div>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Active Students</p>
              <h3 className="text-3xl font-extrabold text-gray-800">{stats.activeStudents}</h3>
            </div>
          </div>

          <div className="soft-ui-box p-8 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-yellow-50 text-yellow-600 flex items-center justify-center soft-ui-inset">
              <Star size={32} />
            </div>
            <div>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Avg Rating</p>
              <h3 className="text-3xl font-extrabold text-gray-800">{stats.avgRating.toFixed(1)}</h3>
            </div>
          </div>

          <div className="soft-ui-box p-8 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center soft-ui-inset">
              <TrendingUp size={32} />
            </div>
            <div>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Classes Completed</p>
              <h3 className="text-3xl font-extrabold text-gray-800">{stats.totalClasses}</h3>
            </div>
          </div>
        </div>

        {/* Main Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 text-gray-700">
          
          {/* Upcoming Bookings */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Calendar className="text-primary-600" />
              Upcoming Classes
            </h2>
            
            <div className="space-y-4">
              {upcomingBookings.length > 0 ? (
                upcomingBookings.map((booking) => (
                  <div key={booking.id} className="soft-ui-box p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-xl transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400 overflow-hidden soft-ui-inset border-2 border-white">
                        {booking.student_details?.avatar_url ? (
                          <img src={booking.student_details.avatar_url} alt="Student" className="w-full h-full object-cover" />
                        ) : (
                          booking.student_details?.username?.charAt(0).toUpperCase() || 'S'
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-800">{booking.student_details?.username || 'Unknown Student'}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                          <Clock size={14} />
                          <span>{new Date(booking.availability_slot_details?.start_time).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <button className="px-5 py-2.5 bg-background soft-ui-button text-gray-600 font-bold text-sm hover:text-primary-600">
                        View Profile
                      </button>
                      <button className="px-5 py-2.5 bg-primary-600 text-white font-bold text-sm rounded-xl hover:bg-primary-700 shadow-md flex items-center gap-2">
                        <ExternalLink size={16} />
                        Enter Class
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center soft-ui-box bg-gray-50 border-2 border-dashed border-gray-200 text-gray-400">
                  No upcoming classes scheduled yet. Keep your availability updated!
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats / Feedback */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <CheckCircle className="text-secondary" />
              Recent Feedback
            </h2>
            <div className="soft-ui-box p-6 space-y-6 bg-gradient-to-br from-white to-gray-50">
              <div className="flex items-center justify-between">
                <p className="font-bold text-gray-400 text-sm uppercase">Top Review</p>
                <div className="flex text-yellow-400"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
              </div>
              <p className="italic text-gray-600 text-lg leading-relaxed">"Alfredo is a very patient teacher. The interactive exercises were great!"</p>
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="w-8 h-8 rounded-full bg-primary-100"></div>
                <span className="text-sm font-bold text-gray-500">- Maria Clara</span>
              </div>
            </div>
          </div>

        </div>
          </>
        )}

        {activeTab === 'enroll' && <AdminEnrollment />}
        {activeTab === 'assignments' && <AdminAssignments />}
        {activeTab === 'exams' && <AdminExams />}
        {activeTab === 'markbook' && <Markbook />}
        {activeTab === 'collaborative' && <CollaborativeWork />}
        {activeTab === 'clubs' && <ConversationClubs />}

      </div>
    </div>
  );
};

export default TeacherDashboard;
