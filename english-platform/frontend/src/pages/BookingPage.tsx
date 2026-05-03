import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Calendar as CalendarIcon, Clock, CheckCircle, ChevronLeft, User, Loader2, ChevronRight, Star } from 'lucide-react';

interface AvailabilitySlot {
    id: number;
    teacher_name: string;
    teacher_rating: number;
    teacher_bio: string;
    teacher_reviews: number;
    start_time: string;
    end_time: string;
}

const BookingPage: React.FC = () => {
    const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
    const [loading, setLoading] = useState(true);
    const [bookingId, setBookingId] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSlots = async () => {
            try {
                const response = await api.get('/scheduling/availability/');
                const data = response.data.results || response.data;
                setSlots(data);
                
                // Set initial selected date to the first available slot if it exists
                if (data.length > 0) {
                    setSelectedDate(new Date(data[0].start_time));
                    setCurrentMonth(new Date(data[0].start_time));
                }
            } catch (err) {
                console.error('Error fetching slots', err);
            } finally {
                setLoading(false);
            }
        };
        fetchSlots();
    }, []);

    const handleBook = async (slotId: number) => {
        setBookingId(slotId);
        try {
            await api.post('/scheduling/bookings/', {
                availability_slot: slotId
            });
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            console.error('Booking failed', err);
            setBookingId(null);
            alert('Booking failed. Please try again.');
        }
    };

    // Calendar Helper functions
    const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

    const days = Array.from({ length: getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth()) }, (_, i) => i + 1);
    const firstDay = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());

    const isDateAvailable = (day: number) => {
        const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        const dateStr = d.toDateString();
        return slots.some(slot => new Date(slot.start_time).toDateString() === dateStr);
    };

    const isSelected = (day: number) => {
        const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return selectedDate.toDateString() === d.toDateString();
    };

    const filteredSlots = slots.filter(slot => 
        new Date(slot.start_time).toDateString() === selectedDate.toDateString()
    ).sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime());

    if (loading) return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
            <Loader2 className="animate-spin text-primary-600 mb-4" size={48} />
            <p className="text-gray-500 font-bold animate-pulse">Designing your learning schedule...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-background p-4 md:p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-10">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="animate-in slide-in-from-left duration-700">
                        <Link to="/dashboard" className="text-primary-600 font-bold hover:underline mb-4 inline-block flex items-center gap-2 group">
                            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
                        </Link>
                        <h1 className="text-5xl font-black text-gray-800 tracking-tight">Pick your Moment</h1>
                        <p className="text-gray-500 mt-2 text-lg">Your next breakthrough in English is just one slot away.</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Calendar Section */}
                    <div className="lg:col-span-7 soft-ui-box p-8 bg-white/80 backdrop-blur-md animate-in fade-in duration-1000">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-2xl font-black text-gray-800 capitalize">
                                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                            </h2>
                            <div className="flex gap-4">
                                <button 
                                    onClick={() => {
                                        const newMonth = new Date(currentMonth);
                                        newMonth.setMonth(newMonth.getMonth() - 1);
                                        setCurrentMonth(newMonth);
                                    }}
                                    className="w-12 h-12 soft-ui-button flex items-center justify-center text-gray-600 hover:text-primary-600"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button 
                                    onClick={() => {
                                        const newMonth = new Date(currentMonth);
                                        newMonth.setMonth(newMonth.getMonth() + 1);
                                        setCurrentMonth(newMonth);
                                    }}
                                    className="w-12 h-12 soft-ui-button flex items-center justify-center text-gray-600 hover:text-primary-600"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-4">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="text-center font-bold text-gray-400 text-sm uppercase tracking-widest pb-4">
                                    {day}
                                </div>
                            ))}
                            
                            {Array(firstDay).fill(null).map((_, i) => (
                                <div key={`empty-${i}`} />
                            ))}

                            {days.map(day => {
                                const hasSlots = isDateAvailable(day);
                                const available = true; // Force all days to be selectable
                                const selected = isSelected(day);
                                return (
                                    <button
                                        key={day}
                                        disabled={!available}
                                        onClick={() => setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
                                        className={`
                                            relative aspect-square w-full rounded-2xl flex flex-col items-center justify-center font-black text-xl transition-all duration-300
                                            ${selected ? 'bg-primary-600 text-white shadow-xl scale-110 z-10' : 
                                              available ? 'soft-ui-button text-gray-800 hover:scale-105 active:scale-95' : 
                                              'text-gray-200 cursor-default opacity-50'}
                                        `}
                                    >
                                        {day}
                                        {hasSlots && !selected && (
                                            <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-12 p-6 bg-primary-50 rounded-3xl border border-primary-100 flex items-center gap-4">
                             <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary-600 shadow-sm border border-primary-100">
                                <Clock size={24} />
                             </div>
                             <div>
                                <p className="text-gray-500 font-bold text-sm uppercase tracking-wider">Helpful Tip</p>
                                <p className="text-primary-800 font-medium italic">Classes are more effective early in the morning!</p>
                             </div>
                        </div>
                    </div>

                    {/* Slots Section */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="soft-ui-box p-6 bg-primary-600 text-white animate-in slide-in-from-right duration-700">
                            <h3 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Selected Date</h3>
                            <p className="text-3xl font-black">{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                        </div>

                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredSlots.length > 0 ? (
                                filteredSlots.map((slot, idx) => (
                                    <div 
                                        key={slot.id} 
                                        className="soft-ui-box p-6 hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-primary-200 group bg-white/90 animate-in fade-in slide-in-from-bottom-5"
                                        style={{ animationDelay: `${idx * 100}ms` }}
                                    >
                                        <div className="flex justify-between items-center mb-6">
                                            <div className="px-4 py-2 bg-primary-50 text-primary-600 rounded-xl font-black text-2xl tracking-tight shadow-inner">
                                                {new Date(slot.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <div className="flex gap-0.5">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                                                    ))}
                                                </div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Premium Session</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-200 to-white border-2 border-primary-100 flex items-center justify-center text-primary-700 font-black text-xl shadow-sm">
                                                {slot.teacher_name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-gray-800 text-lg group-hover:text-primary-600 transition-colors uppercase tracking-tight">{slot.teacher_name}</p>
                                                <p className="text-xs text-primary-500 font-bold">Native Professional • {slot.teacher_reviews} Ratings</p>
                                            </div>
                                        </div>

                                        <button 
                                            onClick={() => handleBook(slot.id)}
                                            disabled={bookingId === slot.id}
                                            className={`
                                                w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-xl
                                                ${bookingId === slot.id ? 'bg-green-500 text-white' : 'bg-primary-600 text-white hover:bg-primary-500 hover:-translate-y-1'}
                                            `}
                                        >
                                            {bookingId === slot.id ? (
                                                <>
                                                    <CheckCircle size={24} className="animate-bounce" />
                                                    RESERVED!
                                                </>
                                            ) : (
                                                <>
                                                    <CalendarIcon size={20} />
                                                    SECURE THIS SPOT
                                                </>
                                            )}
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div className="p-20 text-center soft-ui-box bg-gray-50/50 border-2 border-dashed border-gray-200 animate-in zoom-in duration-500">
                                    <div className="w-20 h-20 bg-gray-100 rounded-3xl mx-auto mb-6 flex items-center justify-center text-gray-300">
                                        <Clock size={40} />
                                    </div>
                                    <p className="text-gray-400 font-black text-xl uppercase tracking-widest">Fully Booked</p>
                                    <p className="text-gray-400 text-sm mt-3 px-4">Our teachers are busy creating breakthroughs. Try another date!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #cbd5e1;
                }
            `}</style>
        </div>
    );
};

export default BookingPage;
