import React, { useState } from 'react';

interface Exercise {
    id: number;
    exercise_type: 'FILL_GAPS' | 'REORDER';
    instruction: string;
    content: any;
    correct_answer: string;
}

interface Props {
    exercises: Exercise[];
    onAllComplete: () => void;
}

const ExerciseManager: React.FC<Props> = ({ exercises, onAllComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState<{ isCorrect: boolean; show: boolean } | null>(null);

    const currentExercise = exercises[currentIndex];

    const handleAnswer = (isCorrect: boolean) => {
        setFeedback({ isCorrect, show: true });
        
        if (isCorrect) {
            setTimeout(() => {
                setFeedback(null);
                if (currentIndex < exercises.length - 1) {
                    setCurrentIndex(currentIndex + 1);
                } else {
                    onAllComplete();
                }
            }, 1500);
        } else {
            setTimeout(() => setFeedback(null), 2000);
        }
    };

    if (!currentExercise) return null;

    return (
        <div className="mt-12 p-8 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold text-primary-600 uppercase tracking-widest">
                    Practice Time! ({currentIndex + 1} / {exercises.length})
                </span>
                <div className="flex gap-1">
                    {exercises.map((_, i) => (
                        <div 
                            key={i} 
                            className={`w-3 h-3 rounded-full ${i <= currentIndex ? 'bg-primary-500' : 'bg-gray-200'}`}
                        />
                    ))}
                </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">{currentExercise.instruction}</h3>
            
            <div className="my-8">
                {currentExercise.exercise_type === 'FILL_GAPS' ? (
                    <GapFiller 
                        content={currentExercise.content} 
                        correctAnswer={currentExercise.correct_answer}
                        onAnswer={handleAnswer}
                    />
                ) : (
                    <SentenceReorder 
                        content={currentExercise.content}
                        correctAnswer={currentExercise.correct_answer}
                        onAnswer={handleAnswer}
                    />
                )}
            </div>

            {feedback && (
                <div className={`text-center p-4 rounded-2xl font-bold animate-bounce ${feedback.isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {feedback.isCorrect ? '✨ Excellent! Correct!' : '❌ Try again, you can do it!'}
                </div>
            )}
        </div>
    );
};

// Internal components for simplicity in MVP
const GapFiller: React.FC<{ content: any; correctAnswer: string; onAnswer: (c: boolean) => void }> = ({ content, correctAnswer, onAnswer }) => {
    const [selected, setSelected] = useState<string | null>(null);
    const parts = content.text.split('___');

    return (
        <div className="space-y-6">
            <p className="text-2xl text-gray-700 font-medium leading-relaxed">
                {parts[0]}
                <span className="inline-block min-w-[100px] border-b-4 border-primary-300 px-4 text-primary-600 italic mx-2">
                    {selected || '...'}
                </span>
                {parts[1]}
            </p>
            <div className="flex flex-wrap gap-3">
                {content.options.map((opt: string) => (
                    <button
                        key={opt}
                        onClick={() => {
                            setSelected(opt);
                            onAnswer(opt.toLowerCase() === correctAnswer.toLowerCase());
                        }}
                        className={`px-6 py-3 rounded-xl font-bold transition-all ${selected === opt ? 'bg-primary-600 text-white shadow-lg scale-105' : 'bg-white text-gray-700 hover:bg-primary-50'}`}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
};

const SentenceReorder: React.FC<{ content: any; correctAnswer: string; onAnswer: (c: boolean) => void }> = ({ content, correctAnswer, onAnswer }) => {
    const [selectedWords, setSelectedWords] = useState<string[]>([]);
    const availableWords = content.words.filter((w: string) => !selectedWords.includes(w));

    const checkAnswer = (newSelection: string[]) => {
        if (newSelection.length === content.words.length) {
            onAnswer(newSelection.join(' ') === correctAnswer);
        }
    };

    return (
        <div className="space-y-6">
            <div className="min-h-[60px] p-4 bg-white/50 rounded-2xl border-2 border-primary-100 flex flex-wrap gap-2 items-center">
                {selectedWords.map((word, i) => (
                    <button 
                        key={i}
                        onClick={() => setSelectedWords(selectedWords.filter(w => w !== word))}
                        className="bg-primary-100 text-primary-700 px-4 py-2 rounded-xl font-bold animate-in fade-in zoom-in"
                    >
                        {word}
                    </button>
                ))}
            </div>
            <div className="flex flex-wrap gap-3">
                {availableWords.sort().map((word: string, i: number) => (
                    <button
                        key={i}
                        onClick={() => {
                            const updated = [...selectedWords, word];
                            setSelectedWords(updated);
                            checkAnswer(updated);
                        }}
                        className="px-6 py-3 bg-white text-gray-700 rounded-xl font-bold border border-gray-200 hover:border-primary-400 hover:bg-primary-50 transition-all shadow-sm"
                    >
                        {word}
                    </button>
                ))}
            </div>
            <button 
                onClick={() => setSelectedWords([])}
                className="text-xs text-gray-400 hover:text-gray-600 underline font-bold uppercase"
            >
                Reset order
            </button>
        </div>
    );
};

export default ExerciseManager;
