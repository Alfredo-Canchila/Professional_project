import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Book, PlayCircle, CheckCircle, ChevronRight, Search, X } from 'lucide-react';

interface Lesson {
    id: number;
    title: string;
    order: number;
    content_type: string;
    is_completed: boolean;
}

interface Unit {
    id: number;
    title: string;
    description: string;
    lessons: Lesson[];
    final_exam?: {
        id: number;
        title: string;
        is_active: boolean;
        required_score: number;
    };
}

interface Level {
    id: number;
    name: string;
    units: Unit[];
}

const ModulesPage: React.FC = () => {
    const [level, setLevel] = useState<Level | null>(null);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const response = await api.get('/learning/levels/');
                const data = response.data.results || response.data;
                if (Array.isArray(data) && data.length > 0) {
                    const params = new URLSearchParams(window.location.search);
                    const targetLevel = params.get('level') || 'A1';
                    const selected = data.find((l: Level) => l.name.includes(targetLevel)) || data[0];
                    setLevel(selected);
                }
            } catch (err) {
                console.error('Error fetching modules', err);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, []);

    // Filter lessons by search query across all units
    const filteredUnits = useMemo(() => {
        if (!level) return [];
        if (!search.trim()) return level.units;
        const q = search.toLowerCase();
        return level.units.map(unit => ({
            ...unit,
            lessons: unit.lessons.filter(l => l.title.toLowerCase().includes(q))
        })).filter(unit => unit.lessons.length > 0);
    }, [level, search]);

    const totalLessons = level?.units.flatMap(u => u.lessons).length || 0;
    const completedLessons = level?.units.flatMap(u => u.lessons).filter(l => l.is_completed).length || 0;

    if (loading) return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <p className="text-gray-400 font-bold animate-pulse">Loading modules...</p>
        </div>
    );
    if (!level) return <div className="p-10 text-center">No modules found.</div>;

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-4xl mx-auto space-y-10">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <Link to="/dashboard" className="text-primary-600 font-bold hover:underline mb-4 inline-flex items-center gap-1 group">
                            <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> Back to Dashboard
                        </Link>
                        <h1 className="text-4xl font-extrabold text-gray-800">{level.name} Course</h1>
                        <p className="text-gray-500 mt-2">
                            <span className="font-bold text-primary-600">{completedLessons}</span> of <span className="font-bold">{totalLessons}</span> lessons completed
                        </p>
                    </div>
                </header>

                {/* Search Bar */}
                <div className="relative">
                    <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search lessons by name..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-14 pr-12 py-4 bg-white rounded-2xl soft-ui-inset border-none outline-none text-gray-700 font-medium focus:ring-2 focus:ring-primary-500 transition-all"
                    />
                    {search && (
                        <button
                            onClick={() => setSearch('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X size={18} />
                        </button>
                    )}
                </div>

                {/* Search Results Info */}
                {search && (
                    <p className="text-sm text-gray-400 font-medium -mt-4">
                        {filteredUnits.reduce((acc, u) => acc + u.lessons.length, 0)} results for "<span className="text-primary-600 font-bold">{search}</span>"
                    </p>
                )}

                {filteredUnits.length === 0 ? (
                    <div className="soft-ui-box p-16 text-center space-y-4">
                        <div className="text-6xl">🔍</div>
                        <h3 className="text-xl font-bold text-gray-600">No lessons found</h3>
                        <p className="text-gray-400">Try a different keyword, like "numbers", "greetings", or "grammar".</p>
                        <button onClick={() => setSearch('')} className="px-6 py-3 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors mt-4">
                            Clear Search
                        </button>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {filteredUnits.map((unit) => (
                            <div key={unit.id} className="soft-ui-box p-8 space-y-6">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-gray-800">{unit.title}</h2>
                                        <p className="text-gray-500 mt-1">{unit.description}</p>

                                        {/* Unit Progress Bar */}
                                        <div className="mt-4 flex items-center gap-4">
                                            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden soft-ui-inset relative">
                                                <div
                                                    className="absolute inset-y-0 left-0 bg-primary-600 rounded-full transition-all duration-1000 ease-out"
                                                    style={{
                                                        width: `${(unit.lessons.filter(l => l.is_completed).length / (unit.lessons.length || 1)) * 100}%`
                                                    }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-bold text-primary-600 min-w-[3rem]">
                                                {Math.round((unit.lessons.filter(l => l.is_completed).length / (unit.lessons.length || 1)) * 100)}%
                                            </span>
                                        </div>
                                    </div>
                                    <div className="bg-primary-50 text-primary-600 px-4 py-2 rounded-2xl text-sm font-bold border border-primary-100">
                                        {unit.lessons.length} Lessons
                                    </div>
                                </div>

                                <div className="grid gap-4">
                                    {unit.lessons.map((lesson) => (
                                        <Link
                                            to={`/lesson/${lesson.id}`}
                                            key={lesson.id}
                                            className="flex items-center justify-between p-4 bg-white/50 hover:bg-white rounded-2xl transition-all group border border-transparent hover:border-primary-200"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-background soft-ui-inset flex items-center justify-center text-primary-600">
                                                    {lesson.content_type === 'VIDEO' ? <PlayCircle size={20} /> : <Book size={20} />}
                                                </div>
                                                <div>
                                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Lesson {lesson.order}</span>
                                                    <p className={`font-bold ${search ? 'text-primary-700' : 'text-gray-700'}`}>
                                                        {search ? (
                                                            // Highlight matching text
                                                            lesson.title.split(new RegExp(`(${search})`, 'gi')).map((part, i) =>
                                                                part.toLowerCase() === search.toLowerCase()
                                                                    ? <mark key={i} className="bg-primary-100 text-primary-700 rounded px-0.5">{part}</mark>
                                                                    : part
                                                            )
                                                        ) : lesson.title}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <CheckCircle
                                                    size={20}
                                                    className={lesson.is_completed ? "text-green-500" : "text-gray-200"}
                                                />
                                                <ChevronRight size={20} className="text-gray-300 group-hover:text-primary-600 transition-colors" />
                                            </div>
                                        </Link>
                                    ))}
                                </div>

                                {/* Final Exam Section */}
                                {unit.final_exam && unit.final_exam.is_active && (
                                    <div className="mt-6 p-6 border-2 border-dashed border-primary-200 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between bg-primary-50/50 gap-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800">🎓 {unit.final_exam.title}</h3>
                                            <p className="text-sm font-medium text-gray-500 mt-1">Unlock this final evaluation by completing all lessons in the unit.</p>
                                        </div>
                                        <Link
                                            to={unit.lessons.every(l => l.is_completed) ? `/exam/${unit.final_exam.id}` : '#'}
                                            className={`px-8 py-4 font-black rounded-xl transition-all whitespace-nowrap text-center ${unit.lessons.length > 0 && unit.lessons.every(l => l.is_completed) ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-xl hover:-translate-y-1' : 'bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none'}`}
                                        >
                                            {unit.lessons.length > 0 && unit.lessons.every(l => l.is_completed) ? "Take Final Exam" : "Locked 🔒"}
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ModulesPage;
