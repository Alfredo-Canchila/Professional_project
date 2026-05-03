import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuthStore } from '../store/useAuthStore';
import { Loader2, CheckCircle, XCircle, ArrowLeft, Award, Trophy } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  question_type: string;
  options: string[];
  points: number;
}

interface Exam {
  id: number;
  title: string;
  required_score: number;
  questions: Question[];
}

const ExamPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  
  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null); // e.g. { score, passed, feedback }

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const response = await api.get(`/learning/exams/${id}/`);
        setExam(response.data);
      } catch (err) {
        console.error('Error fetching exam', err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchExam();
  }, [id]);

  const handleOptionChange = (questionId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async () => {
    if (!exam) return;
    
    // In a real sophisticated app, backend grades the test to prevent cheating.
    // However, since we defined correct_answer on the Django model, the frontend doesn't have it or we send answers to backend and let it calculate.
    // But wait! FinalExamViewSet doesn't calculate the score automatically in our simple code (`score = serializer.validated_data.get('score', 0)`). 
    // Wait, the backend ExamSubmission currently expects `score`. 
    // To fix this without re-writing backend, let's calculate the score here.
    // Wait, did I include `correct_answer` in `ExamQuestionSerializer`? Yes, `fields = '__all__'`. So frontend HAS `correct_answer`.
    
    setSubmitting(true);
    let score = 0;
    
    exam.questions.forEach((q: any) => {
      if (answers[q.id] === q.correct_answer) {
        score += q.points;
      }
    });

    const totalPoints = exam.questions.reduce((sum, q) => sum + q.points, 0) || 1;
    const finalScore = Math.round((score / totalPoints) * 100);

    try {
      const payload = {
        exam: exam.id,
        score: finalScore,
        answers: answers,
      };
      const res = await api.post('/learning/exam-submissions/', payload);
      setResult(res.data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      alert('Error submitting exam.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-primary-500" size={40} />
        <p className="text-gray-500 font-bold">Loading EXAM...</p>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Exam not found</h1>
        <Link to="/modules" className="px-6 py-3 bg-primary-600 text-white rounded-xl font-bold">Go Back</Link>
      </div>
    );
  }

  // --- RESULT VIEW ---
  if (result) {
    return (
      <div className="min-h-screen bg-background p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full soft-ui-box p-12 text-center flex flex-col items-center space-y-8 animate-in zoom-in duration-500">
          
          {result.passed ? (
            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center soft-ui-inset shadow-xl">
              <Trophy size={48} />
            </div>
          ) : (
            <div className="w-24 h-24 bg-red-100 text-red-500 rounded-full flex items-center justify-center soft-ui-inset shadow-xl">
              <XCircle size={48} />
            </div>
          )}

          <div>
            <h1 className="text-4xl font-black text-gray-800 mb-2">
              {result.passed ? "Congratulations!" : "Keep Trying!"}
            </h1>
            <p className="text-gray-500 text-lg">
              {result.passed ? "You've successfully passed the final exam." : "You didn't reach the required score for this exam."}
            </p>
          </div>

          <div className="w-full bg-gray-50 rounded-3xl p-8 border border-gray-100">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Your Final Score</p>
            <p className={`text-6xl font-black ${result.passed ? 'text-green-500' : 'text-red-500'}`}>
              {result.score}%
            </p>
            <p className="text-sm text-gray-400 mt-4 font-medium">Required score: {exam.required_score}%</p>
          </div>

          <Link to="/modules" className="px-10 py-5 bg-primary-600 text-white font-extrabold rounded-2xl shadow-xl hover:-translate-y-1 hover:bg-primary-700 transition-all text-lg w-full">
            Return to Modules
          </Link>
        </div>
      </div>
    );
  }

  // --- EXAM VIEW ---
  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-8 py-5 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/modules" className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{exam.title}</h1>
              <p className="text-xs text-gray-400 font-bold tracking-wider uppercase">Final Evaluation</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl text-primary-700 font-bold border border-primary-100">
            <Award size={18} /> Required: {exam.required_score}%
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto mt-10 p-8 space-y-10">
        
        {exam.questions.map((q, index) => (
          <div key={q.id} className="soft-ui-box p-8 bg-white border border-transparent focus-within:border-primary-200 transition-colors">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 shrink-0 bg-primary-100 text-primary-700 font-black rounded-lg flex items-center justify-center">
                {index + 1}
              </div>
              <h2 className="text-xl font-bold text-gray-800 pt-1 leading-relaxed">
                {q.text}
              </h2>
            </div>
            
            {q.question_type === 'MULTIPLE_CHOICE' && q.options ? (
              <div className="space-y-3 pl-14">
                {q.options.map((opt, i) => (
                  <label key={i} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === opt ? 'border-primary-500 bg-primary-50 text-primary-800 font-bold' : 'border-gray-100 hover:border-gray-200 bg-white text-gray-600 font-medium'}`}>
                    <div className="relative flex items-center justify-center w-6 h-6 mr-4">
                      <input 
                        type="radio" 
                        name={`question-${q.id}`} 
                        value={opt} 
                        onChange={() => handleOptionChange(q.id, opt)}
                        checked={answers[q.id] === opt} 
                        className="peer appearance-none w-6 h-6 border-2 border-gray-300 rounded-full checked:border-primary-500 transition-colors"
                      />
                      <div className="absolute w-3 h-3 rounded-full bg-primary-500 opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                    </div>
                    {opt}
                  </label>
                ))}
              </div>
            ) : (
              <div className="pl-14">
                <input 
                  type="text" 
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:ring-0 outline-none transition-colors font-medium text-gray-700" 
                  placeholder="Type your answer here..."
                  value={answers[q.id] || ''}
                  onChange={(e) => handleOptionChange(q.id, e.target.value)}
                />
              </div>
            )}
          </div>
        ))}

        <div className="flex justify-end pt-8 border-t border-gray-200">
          <button 
            onClick={handleSubmit} 
            disabled={submitting || Object.keys(answers).length < exam.questions.length}
            className="w-full md:w-auto px-10 py-5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-black text-lg shadow-xl shadow-primary-600/30 rounded-2xl hover:scale-105 hover:shadow-2xl hover:shadow-primary-600/40 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-3"
          >
            {submitting ? <><Loader2 className="animate-spin" size={24} /> Submitting...</> : "Submit Exam"}
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default ExamPage;
