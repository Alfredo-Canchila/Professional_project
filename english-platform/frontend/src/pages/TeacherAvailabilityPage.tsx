import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { 
  ChevronLeft, 
  Trash2, 
  Plus, 
  Calendar, 
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const TeacherAvailabilityPage: React.FC = () => {
  const [slots, setSlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newSlot, setNewSlot] = useState({
    date: '',
    time: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchSlots = async () => {
    try {
      const response = await api.get('/scheduling/availability/');
      setSlots(response.data.results || response.data);
    } catch (err) {
      console.error('Error fetching slots', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleAddSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlot.date || !newSlot.time) return;

    try {
      const startTime = new Date(`${newSlot.date}T${newSlot.time}:00`);
      // Start time must be in the future
      if (startTime < new Date()) {
        setError('Start time must be in the future');
        return;
      }
      
      const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // 1 hour duration
      
      await api.post('/scheduling/availability/', {
        start_time: startTime.toISOString(),
        end_time: endTime.toISOString()
      });

      setSuccess('Slot added successfully!');
      setNewSlot({ date: '', time: '' });
      setError('');
      fetchSlots();
    } catch (err) {
      setError('Error adding slot. Check if you already have a slot at this time.');
    }
  };

  const handleDeleteSlot = async (id: number) => {
    try {
      await api.delete(`/scheduling/availability/${id}/`);
      fetchSlots();
    } catch (err) {
      console.error('Error deleting slot', err);
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-400 font-bold animate-pulse">Loading Your Availability Manager...</div>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <Link to="/teacher/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-primary-600 font-bold mb-4 transition-colors group">
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </Link>

        <header>
          <h1 className="text-4xl font-extrabold text-gray-800">Manage Availability</h1>
          <p className="text-gray-500 mt-2">Add or remove your open slots for students to book.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Add Slot Form */}
          <div className="md:col-span-1">
            <div className="soft-ui-box p-6 sticky top-8">
              <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Plus size={18} className="text-primary-600" />
                Add New Slot
              </h3>
              <form onSubmit={handleAddSlot} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Date</label>
                  <input 
                    type="date" 
                    className="w-full p-4 bg-gray-50 border-none rounded-xl soft-ui-inset focus:ring-2 focus:ring-primary-600 transition-all"
                    value={newSlot.date}
                    onChange={(e) => setNewSlot({...newSlot, date: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Time</label>
                  <input 
                    type="time" 
                    className="w-full p-4 bg-gray-50 border-none rounded-xl soft-ui-inset focus:ring-2 focus:ring-primary-600 transition-all"
                    value={newSlot.time}
                    onChange={(e) => setNewSlot({...newSlot, time: e.target.value})}
                    required
                  />
                </div>
                
                {error && (
                  <div className="p-3 bg-red-50 text-red-500 rounded-lg text-sm flex items-center gap-2">
                    <AlertCircle size={16} /> {error}
                  </div>
                )}
                {success && (
                  <div className="p-3 bg-green-50 text-green-500 rounded-lg text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} /> {success}
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full py-4 bg-primary-600 text-white font-bold rounded-2xl shadow-lg hover:bg-primary-700 transition-all transform hover:-translate-y-1 active:scale-95"
                >
                  Add Open Slot
                </button>
              </form>
            </div>
          </div>

          {/* Slots List */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Calendar size={18} className="text-secondary" />
              Existing Slots
            </h3>
            
            <div className="space-y-4">
              {slots.length > 0 ? (
                slots.map((slot) => (
                  <div key={slot.id} className="soft-ui-box p-6 flex justify-between items-center group">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary-50 text-primary-600 rounded-xl group-hover:scale-110 transition-transform">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{new Date(slot.start_time).toLocaleDateString()}</p>
                        <p className="text-sm text-gray-400">{new Date(slot.start_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {slot.is_booked ? (
                        <span className="text-xs font-bold text-green-500 bg-green-50 px-3 py-1 rounded-full uppercase tracking-widest">Booked</span>
                      ) : (
                        <button 
                          onClick={() => handleDeleteSlot(slot.id)}
                          className="p-3 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center soft-ui-box bg-gray-50 border-2 border-dashed border-gray-200 text-gray-400">
                  You haven't added any open slots yet.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TeacherAvailabilityPage;
