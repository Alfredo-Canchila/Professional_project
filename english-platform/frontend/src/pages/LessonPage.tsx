import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { ChevronLeft, Play, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import ExerciseManager from '../components/learning/ExerciseManager';
import XpToast from '../components/ui/XpToast';

interface Lesson {
    id: number;
    title: string;
    lesson_body: string;
    content_type: string;
    media_url: string;
    exercises: any[];
}

interface XpReward {
    xp: number;
    streak: number;
    badges: { name: string; icon: string }[];
}

const LessonPage: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [lesson, setLesson] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState(true);
    const [completing, setCompleting] = useState(false);
    const [exercisesCompleted, setExercisesCompleted] = useState(false);
    const [xpReward, setXpReward] = useState<XpReward | null>(null);

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                const response = await api.get(`/learning/lessons/${id}/`);
                setLesson(response.data);
            } catch (err) {
                console.error('Error fetching lesson', err);
            } finally {
                setLoading(false);
            }
        };
        fetchLesson();
    }, [id]);

    const handleComplete = async () => {
        setCompleting(true);
        try {
            const res = await api.post(`/learning/lessons/${id}/complete/`);
            const data = res.data;
            if (data.xp_earned > 0) {
                setXpReward({
                    xp: data.xp_earned,
                    streak: data.streak,
                    badges: data.new_badges || []
                });
            } else {
                navigate('/modules');
            }
        } catch (err) {
            console.error('Error completing lesson', err);
        } finally {
            setCompleting(false);
        }
    };

    if (loading) return <div className="p-10 text-center">Loading lesson...</div>;
    if (!lesson) return <div className="p-10 text-center">Lesson not found.</div>;

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-5xl mx-auto">
                <Link to="/modules" className="flex items-center gap-2 text-gray-500 hover:text-primary-600 font-bold mb-8 transition-colors">
                    <ChevronLeft size={20} />
                    Back to Modules
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="soft-ui-box p-8">
                            <h1 className="text-3xl font-extrabold text-gray-800 mb-6">{lesson.title}</h1>

                            {lesson.content_type === 'VIDEO' ? (
                                <div className="aspect-video w-full rounded-2xl overflow-hidden soft-ui-inset bg-black mb-8">
                                    <iframe
                                        className="w-full h-full"
                                        src={lesson.media_url}
                                        title="Lesson Video"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            ) : (
                                <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100 flex items-center gap-4 mb-8">
                                    <FileText className="text-primary-600" size={32} />
                                    <div>
                                        <p className="font-bold text-primary-900 text-lg">Reading Material</p>
                                        <p className="text-primary-700 text-sm">Read the lesson body below carefully.</p>
                                    </div>
                                </div>
                            )}

                            <div className="prose max-w-none text-gray-600 leading-relaxed">
                                <h3 className="text-gray-800 font-bold text-xl mb-6">Lesson Content</h3>
                                {lesson.lesson_body.split('\n').map((line, i) => {
                                    const text = line.trim();
                                    if (!text) return <div key={i} className="h-4" />;
                                    
                                    // Parse Bold text helper
                                    const renderText = (str: string) => {
                                        const parts = str.split(/(\*\*.*?\*\*)/g);
                                        return parts.map((part, idx) => {
                                            if (part.startsWith('**') && part.endsWith('**')) {
                                                return <strong key={idx} className="font-extrabold text-gray-800">{part.slice(2, -2)}</strong>;
                                            }
                                            return <React.Fragment key={idx}>{part}</React.Fragment>;
                                        });
                                    };

                                    if (text.startsWith('### ')) {
                                        return (
                                            <div key={i} className="mt-12 mb-6 flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center shadow-lg transform rotate-3">
                                                    <span className="text-2xl">✨</span>
                                                </div>
                                                <h3 className="text-2xl font-black text-gray-800 tracking-tight">
                                                    {renderText(text.replace('### ', ''))}
                                                </h3>
                                            </div>
                                        );
                                    }
                                    if (text.startsWith('## ')) {
                                        return (
                                            <h2 key={i} className="text-3xl font-black text-gray-900 tracking-tighter mt-14 mb-8 border-b-2 border-gray-100 pb-4 flex items-center gap-3">
                                                <span className="w-2 h-8 bg-secondary rounded-full"></span>
                                                {renderText(text.replace('## ', ''))}
                                            </h2>
                                        );
                                    }
                                    if (text.startsWith('[ERROR]') || text.startsWith('Watch out:')) {
                                        return (
                                            <div key={i} className="p-6 bg-red-50 border border-red-100 rounded-3xl my-6 flex items-start gap-4 shadow-sm">
                                                <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0 mt-1 shadow-inner">
                                                    ⚠️
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-red-800 mb-1 uppercase tracking-widest text-xs">Common Mistake</h4>
                                                    <p className="text-red-900 text-base leading-relaxed">{renderText(text.replace(/\[ERROR\]|Watch out:/g, '').trim())}</p>
                                                </div>
                                            </div>
                                        );
                                    }
                                    if (text.startsWith('Tip:') || text.startsWith('**Tip:**')) {
                                        return (
                                            <div key={i} className="p-6 bg-yellow-50 border border-yellow-100 rounded-3xl my-6 flex items-start gap-4 shadow-sm">
                                                <div className="w-10 h-10 rounded-2xl bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0 mt-1 shadow-inner">
                                                    💡
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-yellow-800 mb-1 uppercase tracking-widest text-xs">Pro Tip</h4>
                                                    <p className="text-yellow-900 text-base leading-relaxed">{renderText(text.replace(/Tip:|\*\*Tip:\*\*/g, '').trim())}</p>
                                                </div>
                                            </div>
                                        );
                                    }
                                    if (text.startsWith('Pronunciation:')) {
                                        return (
                                            <div key={i} className="inline-flex items-center gap-3 bg-blue-50 text-blue-700 font-bold px-5 py-3 rounded-2xl my-4 border border-blue-100 shadow-sm">
                                                <span className="text-xl">🗣️</span> {renderText(text.replace('Pronunciation:', '').trim())}
                                            </div>
                                        );
                                    }
                                    if (text.startsWith('Example:') || text.startsWith('**Example:**')) {
                                        return (
                                            <div key={i} className="p-6 bg-gray-50 border-2 border-gray-100 rounded-3xl my-5 flex flex-col gap-3 relative overflow-hidden group hover:border-primary-200 transition-colors">
                                                <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-400 group-hover:bg-primary-500 transition-colors"></div>
                                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Example</span>
                                                <p className="text-gray-700 font-medium text-lg ml-2">{renderText(text.replace(/Example:|\*\*Example:\*\*/g, '').trim())}</p>
                                            </div>
                                        );
                                    }
                                    if (text.startsWith('- ')) {
                                        return (
                                            <ul key={i} className="list-none space-y-2 my-3">
                                                <li className="flex items-start gap-4 ml-4">
                                                    <div className="w-2 h-2 rounded-full bg-primary-400 mt-2.5 flex-shrink-0 shadow-sm" />
                                                    <span className="text-gray-600 text-lg leading-relaxed">{renderText(text.replace('- ', '').trim())}</span>
                                                </li>
                                            </ul>
                                        );
                                    }
                                    return <p key={i} className="text-lg text-gray-600 leading-relaxed mb-6">{renderText(text)}</p>;
                                })}
                            </div>

                            {lesson.exercises && lesson.exercises.length > 0 && (
                                <ExerciseManager
                                    exercises={lesson.exercises}
                                    onAllComplete={() => setExercisesCompleted(true)}
                                />
                            )}
                        </div>

                        <button
                            onClick={handleComplete}
                            disabled={completing || (lesson.exercises.length > 0 && !exercisesCompleted)}
                            className={`w-full py-5 ${(completing || (lesson.exercises.length > 0 && !exercisesCompleted)) ? 'bg-gray-400' : 'bg-secondary'} text-white font-bold rounded-2xl shadow-lg hover:bg-secondary/90 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 mt-10`}
                        >
                            {completing ? <Loader2 className="animate-spin" size={24} /> : <CheckCircle2 size={24} />}
                            {completing ? 'Saving Progress...' :
                                (lesson.exercises.length > 0 && !exercisesCompleted) ? 'Complete Exercises to Finish' : 'Complete Lesson & Continue'}
                        </button>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="soft-ui-box p-6">
                            <h4 className="font-bold text-gray-800 mb-4">Lesson Info</h4>
                            <ul className="space-y-4 text-sm">
                                <li className="flex justify-between text-gray-500">
                                    <span>Type</span>
                                    <span className="font-bold text-gray-800 uppercase">{lesson.content_type}</span>
                                </li>
                                <li className="flex justify-between text-gray-500">
                                    <span>Duration</span>
                                    <span className="font-bold text-gray-800">10-15 min</span>
                                </li>
                                <li className="flex justify-between text-gray-500">
                                    <span>Points</span>
                                    <span className="font-bold text-primary-600">+50 XP</span>
                                </li>
                            </ul>
                        </div>

                        <div className="soft-ui-box p-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white border-none">
                            <Play className="mb-4" size={32} />
                            <h4 className="text-xl font-bold mb-2 text-white">Need Help?</h4>
                            <p className="text-primary-100 text-sm mb-4">Schedule a session with a teacher to discuss this lesson.</p>
                            <Link to="/booking" className="block w-full py-3 text-center bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 transition-colors">
                                Book Live Class
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {xpReward && (
                <XpToast
                    xp={xpReward.xp}
                    streak={xpReward.streak}
                    badges={xpReward.badges}
                    onDismiss={() => {
                        setXpReward(null);
                        navigate('/modules');
                    }}
                />
            )}
        </div>
    );
};

export default LessonPage;
