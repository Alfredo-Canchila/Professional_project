import React, { useState } from 'react';
import { Star, X, Send, Loader2 } from 'lucide-react';
import api from '../../utils/api';

interface Props {
    bookingId: number;
    teacherName: string;
    onClose: () => void;
    onSuccess: () => void;
}

const ReviewModal: React.FC<Props> = ({ bookingId, teacherName, onClose, onSuccess }) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            // Teacher ID will be handled by the backend ReviewViewSet
            await api.post('/scheduling/reviews/', {
                booking: bookingId,
                rating,
                comment
            });
            onSuccess();
        } catch (err) {
            console.error('Failed to submit review', err);
            alert('Could not submit review. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-300 shadow-2xl">
                <div className="p-6 bg-primary-600 text-white flex justify-between items-center">
                    <h2 className="text-xl font-bold">Rate your lesson</h2>
                    <button onClick={onClose} className="hover:rotate-90 transition-transform">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-8 space-y-6">
                    <div className="text-center space-y-2">
                        <p className="text-gray-500 font-medium italic">How was your class with</p>
                        <p className="text-2xl font-black text-gray-800">{teacherName}?</p>
                    </div>

                    <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className={`transition-all hover:scale-110 ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                            >
                                <Star size={40} />
                            </button>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-500 uppercase tracking-widest pl-1">Your Comment</label>
                        <textarea
                            className="w-full soft-ui-inset bg-gray-50 rounded-2xl p-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-300 min-h-[120px]"
                            placeholder="Share your experience..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={submitting || !comment}
                        className="w-full py-4 bg-primary-600 hover:bg-primary-500 disabled:bg-gray-300 text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                        {submitting ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                        {submitting ? 'Submitting...' : 'Submit Review'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;
