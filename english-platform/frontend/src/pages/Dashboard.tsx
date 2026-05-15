import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgressRing } from '../components/ui/ProgressRing';
import { ActivityChart } from '../components/dashboard/ActivityChart';
import { useUserStore } from '../store/useUserStore';
import { useAuthStore } from '../store/useAuthStore';
import { BookOpen, Calendar, Trophy, LogOut, Star, Clock, Video, Loader2, User, Zap, Flame } from 'lucide-react';
import api from '../utils/api';
import ReviewModal from '../components/scheduling/ReviewModal';
import RewardsPanel from '../components/dashboard/RewardsPanel';
import { Coins } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { progressPercentage, setProgress } = useUserStore();
  const { user, logout } = useAuthStore();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [reviewBooking, setReviewBooking] = useState<any>(null);
  const [assignments, setAssignments] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, enrollRes, assignmentsRes] = await Promise.all([
          api.get('/scheduling/bookings/'),
          api.get('/learning/enrollments/'),
          api.get('/learning/assignments/')
        ]);
        setBookings(bookingsRes.data.results || bookingsRes.data);
        setAssignments(assignmentsRes.data.results || assignmentsRes.data);
        
        const enrollments = enrollRes.data.results || enrollRes.data;
        if (enrollments && enrollments.length > 0) {
          setProgress(enrollments[0].progress_percentage);
        } else {
          setProgress(0);
        }
      } catch (err) {
        console.error('Error fetching dashboard data', err);
      } finally {
        setLoadingBookings(false);
      }
    };
    fetchData();
  }, [setProgress]);

  const nextClass = bookings.find(b => b.status === 'CONFIRMED' || b.status === 'PENDING');
  const pastClasses = bookings.filter(b => b.status === 'COMPLETED');

  return (
    <div className="min-h-screen bg-background p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
              Welcome back, {user?.username || 'Student'}! 👋
            </h1>
            <p className="text-gray-500 mt-2">Let's continue your English journey.</p>
          </div>
          <div className="flex gap-4 items-center">
            {(user?.role === 'TEACHER' || user?.role === 'ADMIN') && (
              <Link to="/teacher/dashboard" className="soft-ui-box px-5 py-3 font-semibold text-secondary hover:text-secondary/80 transition-colors flex items-center gap-2">
                <Star size={18} /> Teacher Panel
              </Link>
            )}
            <Link to="/profile" className="soft-ui-box px-5 py-3 font-semibold text-gray-600 hover:text-primary-600 transition-colors flex items-center gap-2">
              <User size={18} /> My Profile
            </Link>
            <Link to="/modules?level=A1" className="soft-ui-box px-5 py-3 font-semibold text-primary-600 hover:text-primary-500 transition-colors flex items-center gap-2">
              <BookOpen size={18} /> A1
            </Link>
            <Link to="/modules?level=A2" className="soft-ui-box px-5 py-3 font-semibold text-secondary hover:text-secondary-500 transition-colors flex items-center gap-2">
              <BookOpen size={18} /> A2
            </Link>
            <button onClick={logout} className="soft-ui-box px-4 py-3 text-red-500 hover:text-red-400 transition-colors" title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {/* Class Reminder Banner */}
        {nextClass && (() => {
          const classTime = new Date(nextClass.availability_slot_details?.start_time || nextClass.start_time);
          const hoursAway = Math.round((classTime.getTime() - Date.now()) / 1000 / 3600);
          if (hoursAway < 0 || hoursAway > 24) return null;
          return (
            <div className="p-6 rounded-3xl shadow-lg bg-gradient-to-r from-primary-600 to-primary-700 text-white border-none flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
                  <Video size={24} />
                </div>
                <div>
                  <p className="font-extrabold text-lg tracking-wide">🔔 ¡Nueva clase próximamente!</p>
                  <p className="text-primary-100 text-sm font-medium mt-1">Tu clase con el Prof. Alfredo es pronto.</p>
                </div>
              </div>
              <a href="https://teams.microsoft.com/meet/23737806957078?p=zuMqE35AEAyf7r6qSg" target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/80 transition-colors inline-block text-center shadow-lg">
                Join Now
              </a>
            </div>
          );
        })()}

        {/* XP & Streak Mini Bar */}
        <div className="flex flex-wrap gap-4">
          <div className="soft-ui-box px-6 py-4 flex items-center gap-3">
            <Zap size={18} className="text-primary-600" />
            <span className="font-bold text-gray-700">{user?.xp_points || 0} XP</span>
          </div>
          <div className="soft-ui-box px-6 py-4 flex items-center gap-3">
            <Flame size={18} className="text-orange-500" />
            <span className="font-bold text-gray-700">{user?.streak_count || 0} Day Streak</span>
          </div>
          <div className="soft-ui-box px-6 py-4 flex items-center gap-3">
            <Coins size={18} className="text-yellow-500" />
            <span className="font-bold text-gray-700">{user?.points_balance || 0} Points</span>
          </div>
          <Link to="/profile" className="soft-ui-box px-6 py-4 flex items-center gap-3 hover:text-primary-600 transition-colors ml-auto">
            <Trophy size={18} className="text-yellow-500" />
            <span className="font-bold text-gray-700">View Badges</span>
          </Link>
        </div>

        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Progress Card */}
          {/* Progress Card A1 */}
          <Link to="/modules?level=A1" className="soft-ui-box p-6 flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-pointer group">
            <h3 className="font-bold text-gray-700 mb-6 self-start group-hover:text-primary-600 transition-colors">Course Progress (A1)</h3>
            <ProgressRing progress={progressPercentage} size={140} strokeWidth={14} />
            <div className="mt-6 flex flex-col items-center">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Level Rank</p>
              <p className="text-lg font-extrabold text-primary-600">Beginner Pro</p>
            </div>
          </Link>

          {/* Progress Card A2 */}
          <Link to="/modules?level=A2" className="soft-ui-box p-6 flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-pointer group border-2 border-transparent hover:border-secondary">
            <h3 className="font-bold text-gray-700 mb-6 self-start group-hover:text-secondary transition-colors">Course Progress (A2)</h3>
            <ProgressRing progress={0} size={140} strokeWidth={14} />
            <div className="mt-6 flex flex-col items-center">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Level Rank</p>
              <p className="text-lg font-extrabold text-secondary">Elementary</p>
            </div>
          </Link>

          {/* Rewards Panel Card */}
          <div className="md:col-span-1">
            <RewardsPanel />
          </div>
          
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ActivityChart />
          </div>
          <div className="soft-ui-box p-6 flex flex-col justify-center bg-gradient-to-br from-secondary/5 to-primary/5 border border-white/50">
            <h4 className="text-xl font-black text-gray-800 mb-2">Learning Analytics</h4>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              You are in the <span className="text-primary-600 font-bold text-lg">Top 15%</span> of students this week. Keep maintaining your streak to unlock the "Master Speaker" badge!
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                <span>WEEKLY GOAL</span>
                <span>80%</span>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[80%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats / Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="soft-ui-box p-6 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center soft-ui-inset">
              <Calendar size={32} />
            </div>
            <div>
              <h4 className="text-gray-500 font-medium">Live Classes</h4>
              {nextClass ? (
                <>
                  <p className="text-xl font-bold text-gray-800">
                    {new Date(nextClass.availability_slot_details?.start_time || Date.now()).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                  <a href="https://teams.microsoft.com/meet/23737806957078?p=zuMqE35AEAyf7r6qSg" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 bg-secondary text-white text-sm mt-2 font-bold rounded-xl hover:bg-secondary/80 transition-colors shadow-md">Join Room &rarr;</a>
                </>
              ) : (
                <>
                  <p className="text-xl font-bold text-gray-800">Book your next session</p>
                  <Link to="/booking" className="text-primary-600 text-sm mt-1 font-semibold cursor-pointer hover:underline">Available Slots &rarr;</Link>
                </>
              )}
            </div>
          </div>

          <div className="soft-ui-box p-6 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-secondary text-white flex items-center justify-center soft-ui-inset">
              <Trophy size={32} />
            </div>
            <div>
              <h4 className="text-gray-500 font-medium">Achievements</h4>
              <p className="text-xl font-bold text-gray-800">5 Day Streak! 🔥</p>
              <p className="text-gray-400 text-sm mt-1">Keep it up to earn the Weekly Badge.</p>
            </div>
          </div>
        </div>

        {/* Assigned Activities */}
        {assignments.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="text-secondary" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">Assigned Activities</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignments.map(asg => (
                <div key={asg.id} className="soft-ui-box p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-md uppercase ${asg.is_completed ? 'bg-green-50 text-green-500' : 'bg-orange-50 text-orange-500'}`}>
                        {asg.is_completed ? 'Completed' : 'Pending'}
                      </span>
                      {asg.due_date && <span className="text-xs text-gray-400"><Clock size={12} className="inline mr-1" />{new Date(asg.due_date).toLocaleDateString()}</span>}
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">{asg.lesson_details?.title}</h3>
                    <p className="text-sm text-gray-500">Assigned by Teacher</p>
                  </div>
                  {!asg.is_completed && (
                    <Link to={`/lesson/${asg.lesson}`} className="mt-4 px-4 py-2 bg-primary-100 text-primary-600 font-bold rounded-xl text-center hover:bg-primary-200 transition-colors">
                      Start Lesson
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Class History */}
        <div className="mt-12 space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Recent Class History</h2>
            {(user?.role === 'TEACHER' || user?.role === 'ADMIN') && (
              <Link to="/teacher/dashboard" className="soft-ui-box px-4 py-2 text-sm font-bold text-secondary hover:bg-secondary/10 transition-colors flex items-center gap-2">
                <Star size={16} />
                Switch to Teacher View
              </Link>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingBookings ? (
              <div className="col-span-full py-10 text-center text-gray-400">
                <Loader2 className="animate-spin inline mr-2" size={20} /> Loading class history...
              </div>
            ) : pastClasses.length > 0 ? (
              pastClasses.map((booking: any) => (
                <div key={booking.id} className="soft-ui-box p-6 bg-white flex flex-col justify-between hover:shadow-xl transition-all border border-transparent hover:border-primary-100 group">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-green-50 text-green-600 rounded-xl group-hover:scale-110 transition-transform">
                        <Video size={20} />
                      </div>
                      <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-md uppercase tracking-wider">Completed</span>
                    </div>
                    <h3 className="font-bold text-gray-800">Lesson with Alfredo Canchila</h3>
                    <p className="text-sm text-gray-400 font-medium mt-1 inline-flex items-center gap-1">
                      <Clock size={12} /> {new Date(booking.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => setReviewBooking(booking)}
                    className="mt-6 w-full py-3 soft-ui-button text-primary-600 font-bold flex items-center justify-center gap-2 hover:bg-primary-50 active:scale-95 transition-all shadow-sm"
                  >
                    <Star size={18} className="fill-current" />
                    Leave Review
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-full p-10 text-center soft-ui-box bg-gray-50 border-2 border-dashed border-gray-200 text-gray-400">
                No past classes yet. Complete your first session to leave a review!
              </div>
            )}
          </div>
        </div>

        {reviewBooking && (
          <ReviewModal 
            bookingId={reviewBooking.id}
            teacherName="Alfredo Canchila"
            onClose={() => setReviewBooking(null)}
            onSuccess={() => {
              setReviewBooking(null);
              // Refresh bookings
              api.get('/scheduling/bookings/').then(res => setBookings(res.data.results || res.data));
            }}
          />
        )}

      </div>
    </div>
  );
};

export default Dashboard;
