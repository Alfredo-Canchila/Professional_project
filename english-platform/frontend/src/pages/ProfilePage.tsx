import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import api from '../utils/api';
import {
  ChevronLeft, Zap, Flame, Trophy, BookOpen, CheckCircle2, Clock, User, Calendar, ArrowRight, MessageCircle, Link as LinkIcon
} from 'lucide-react';

interface LessonCompletion {
  id: number;
  lesson: { title: string; unit: string };
  completed_at: string;
}

interface BadgeItem {
  id: number;
  badge: { name: string; icon: string; description: string };
  awarded_at: string;
}

const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const [completions, setCompletions] = useState<LessonCompletion[]>([]);
  const [badges, setBadges] = useState<BadgeItem[]>([]);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [upcomingClub, setUpcomingClub] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [compRes, badgeRes, enrollRes, clubRes] = await Promise.all([
          api.get('/learning/completions/'),
          api.get('/learning/badges/'),
          api.get('/learning/enrollments/'),
          api.get('/scheduling/conversation-clubs/'),
        ]);
        setCompletions(compRes.data.results || compRes.data);
        setBadges(badgeRes.data.results || badgeRes.data);
        const enrollments = enrollRes.data.results || enrollRes.data;
        if (enrollments.length > 0) setEnrollment(enrollments[0]);
        const clubs: any[] = clubRes.data.results || clubRes.data;
        const next = clubs
          .filter(c => new Date(c.start_time) >= new Date())
          .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())[0];
        if (next) setUpcomingClub(next);
      } catch (err) {
        console.error('Error loading profile data', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const xp = (user as any)?.xp_points || 0;
  const streak = (user as any)?.streak_count || 0;
  const nextLevelXp = 500;
  const xpPercent = Math.min((xp / nextLevelXp) * 100, 100);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-primary-600 font-bold mb-2 transition-colors group text-sm">
          <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
          Back to Dashboard
        </Link>

        {/* Profile Hero */}
        <div className="soft-ui-box p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="w-28 h-28 rounded-3xl bg-primary-100 text-primary-600 flex items-center justify-center text-5xl font-extrabold soft-ui-inset border-4 border-white shadow-xl">
            {user?.username?.charAt(0).toUpperCase() || <User size={48} />}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold text-gray-800">{user?.username}</h1>
            <p className="text-gray-400 mt-1">{user?.email}</p>
            <p className="text-primary-600 font-bold mt-3 capitalize">
              {user?.role === 'TEACHER' ? '🎓 Teacher' : '📚 Student'}
            </p>

            {/* XP Progress Bar */}
            <div className="mt-5">
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-1">
                <span>Level Progress</span>
                <span>{xp} / {nextLevelXp} XP</span>
              </div>
              <div className="h-4 bg-gray-100 rounded-full overflow-hidden soft-ui-inset relative">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full transition-all duration-1000"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="soft-ui-box p-6 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
              <Zap size={24} />
            </div>
            <p className="text-2xl font-extrabold text-gray-800">{xp}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total XP</p>
          </div>

          <div className="soft-ui-box p-6 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
              <Flame size={24} />
            </div>
            <p className="text-2xl font-extrabold text-gray-800">{streak}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Day Streak</p>
          </div>

          <div className="soft-ui-box p-6 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-2xl font-extrabold text-gray-800">{completions.length}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Lessons Done</p>
          </div>

          <div className="soft-ui-box p-6 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-yellow-50 text-yellow-500 flex items-center justify-center">
              <Trophy size={24} />
            </div>
            <p className="text-2xl font-extrabold text-gray-800">{badges.length}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Badges</p>
          </div>
        </div>

        {/* Schedule a Class CTA */}
        <Link
          to="/booking"
          className="soft-ui-box p-6 flex items-center justify-between gap-6 hover:shadow-2xl transition-all duration-300 group border border-transparent hover:border-primary-200 bg-gradient-to-r from-white to-primary-50"
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center soft-ui-inset group-hover:scale-110 transition-transform">
              <Calendar size={32} />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-800 group-hover:text-primary-600 transition-colors">
                Schedule a Live Class
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Pick a time slot and book a session with a native teacher.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-bold text-primary-600 group-hover:translate-x-1 transition-transform">
            Book Now <ArrowRight size={20} />
          </div>
        </Link>

        {/* Badges Section */}
        {badges.length > 0 && (
          <div className="soft-ui-box p-8 space-y-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Trophy className="text-yellow-500" size={22} /> My Badges
            </h2>
            <div className="flex flex-wrap gap-4">
              {badges.map(b => (
                <div key={b.id} className="flex flex-col items-center gap-2 p-4 bg-yellow-50 rounded-2xl border border-yellow-100 min-w-[100px]">
                  <span className="text-4xl">{b.badge.icon}</span>
                  <span className="text-xs font-bold text-gray-600 text-center">{b.badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Study Stats */}
        {enrollment && (
          <div className="soft-ui-box p-8 space-y-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <BookOpen className="text-primary-600" size={22} /> Course Progress
            </h2>
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden soft-ui-inset">
              <div
                className="h-full bg-primary-600 rounded-full transition-all duration-1000"
                style={{ width: `${enrollment.progress_percentage}%` }}
              />
            </div>
            <p className="text-sm font-bold text-primary-600">{Math.round(enrollment.progress_percentage)}% Complete</p>
          </div>
        )}

        {/* Upcoming Conversation Club */}
        {upcomingClub && (
          <div className="soft-ui-box p-6 flex items-center justify-between gap-6 bg-gradient-to-r from-emerald-50 to-white border border-emerald-100 hover:shadow-lg transition-all group">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex flex-col items-center justify-center font-extrabold shadow-md">
                <span className="text-2xl leading-none">{new Date(upcomingClub.start_time).getDate()}</span>
                <span className="text-xs uppercase tracking-widest">{new Date(upcomingClub.start_time).toLocaleString('es', { month: 'short' })}</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MessageCircle size={14} className="text-emerald-600" />
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Próximo Club de Conversación</span>
                </div>
                <h3 className="text-lg font-extrabold text-gray-800 group-hover:text-emerald-700 transition-colors">{upcomingClub.title}</h3>
                <p className="text-gray-400 text-sm mt-0.5 flex items-center gap-1">
                  <Clock size={12} />
                  {new Date(upcomingClub.start_time).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}
                  {' – '}
                  {new Date(upcomingClub.end_time).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}
                  {' · Nivel '}{upcomingClub.level_required}
                </p>
              </div>
            </div>
            <a
              href={upcomingClub.meeting_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-all shadow-md hover:-translate-y-0.5 flex-shrink-0"
            >
              <LinkIcon size={14} /> Unirme
            </a>
          </div>
        )}

        {/* Lesson History */}
        <div className="soft-ui-box p-8 space-y-6">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Clock className="text-gray-400" size={22} /> Completed Lessons
          </h2>
          {loading ? (
            <p className="text-gray-400 animate-pulse">Loading history...</p>
          ) : completions.length > 0 ? (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
              {completions.map((c, i) => (
                <div key={c.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors">
                  <span className="text-primary-600 font-bold w-6 text-center text-sm">{i + 1}</span>
                  <div className="flex-1">
                    <p className="font-bold text-gray-700 text-sm">{c.lesson?.title || 'Lesson'}</p>
                    <p className="text-xs text-gray-400">{new Date(c.completed_at).toLocaleDateString()}</p>
                  </div>
                  <CheckCircle2 size={16} className="text-green-500" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No lessons completed yet. Start learning! 🚀</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
