import React, { useState, useEffect } from 'react';
import { Star, Trash2, Edit2, Plus } from 'lucide-react';
import { getEvents, createEvent, updateEvent, deleteEvent, toggleHighlighted, Event } from '../../services/eventsService';

export function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Event>>({
    name: '',
    organizingBody: '',
    mode: 'Online',
    date: '',
    eligibility: '',
    status: 'upcoming',
    category: '',
    description: '',
    registrationDeadline: '',
    prizes: '',
    highlighted: false,
    registrationFee: 0
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const eventData: Omit<Event, 'id'> = {
        name: formData.name || '',
        organizingBody: formData.organizingBody || '',
        mode: formData.mode || 'Online',
        date: formData.date || '',
        eligibility: formData.eligibility || '',
        status: formData.status || 'upcoming',
        category: formData.category || '',
        description: formData.description || '',
        registrationDeadline: formData.registrationDeadline || '',
        prizes: formData.prizes,
        highlighted: formData.highlighted || false,
        registrationFee: formData.registrationFee
      };

      if (editingId) {
        await updateEvent(editingId, eventData);
      } else {
        await createEvent(eventData);
      }

      resetForm();
      fetchEvents();
    } catch (error) {
      console.error('Failed to save event:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this event?')) return;
    try {
      await deleteEvent(id);
      fetchEvents();
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  };

  const handleToggleHighlight = async (id: string, currentHighlighted: boolean) => {
    try {
      await toggleHighlighted(id, !currentHighlighted);
      fetchEvents();
    } catch (error) {
      console.error('Failed to toggle highlight:', error);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      name: '',
      organizingBody: '',
      mode: 'Online',
      date: '',
      eligibility: '',
      status: 'upcoming',
      category: '',
      description: '',
      registrationDeadline: '',
      prizes: '',
      highlighted: false,
      registrationFee: 0
    });
  };

  const startEdit = (event: Event) => {
    setEditingId(event.id);
    setFormData(event);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-300 rounded w-1/3"></div>
          <div className="h-32 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div className="lg:col-span-8">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Events Management</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Create Event
            </button>
          </div>

          {showForm && (
            <div className="mb-6 p-6 bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 space-y-4">
              <h3 className="font-semibold text-gray-900">{editingId ? 'Edit' : 'Create'} Event</h3>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Event Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Organizing Body"
                  value={formData.organizingBody}
                  onChange={(e) => setFormData({ ...formData, organizingBody: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <select
                  value={formData.mode}
                  onChange={(e) => setFormData({ ...formData, mode: e.target.value as any })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <input
                  type="text"
                  placeholder="Category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Event Date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Registration Deadline"
                  value={formData.registrationDeadline}
                  onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <input
                type="text"
                placeholder="Eligibility"
                value={formData.eligibility}
                onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                className="w-full px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Prizes (optional)"
                  value={formData.prizes}
                  onChange={(e) => setFormData({ ...formData, prizes: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Registration Fee"
                  value={formData.registrationFee}
                  onChange={(e) => setFormData({ ...formData, registrationFee: Number(e.target.value) })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.highlighted}
                  onChange={(e) => setFormData({ ...formData, highlighted: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Highlight this event</span>
              </label>

              <div className="flex gap-2">
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  onClick={resetForm}
                  className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {events.map(event => (
              <div key={event.id} className={`bg-white/60 backdrop-blur-md border rounded-xl p-4 ${event.highlighted ? 'ring-2 ring-blue-400' : 'border-white/60'}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg text-gray-900">{event.name}</h3>
                      {event.highlighted && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                    </div>
                    <p className="text-sm text-gray-600">{event.organizingBody}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleHighlight(event.id, !!event.highlighted)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Star className={`w-4 h-4 ${event.highlighted ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`} />
                    </button>
                    <button
                      onClick={() => startEdit(event)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-2">{event.description}</p>
                <div className="flex gap-2 text-xs">
                  <span className="px-2 py-1 bg-gray-100 rounded">{event.mode}</span>
                  <span className="px-2 py-1 bg-gray-100 rounded">{event.status}</span>
                  <span className="px-2 py-1 bg-gray-100 rounded">{event.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Statistics</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 rounded-xl">
              <span className="text-sm text-gray-700">Total</span>
              <span className="text-lg font-semibold">{events.length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-xl">
              <span className="text-sm text-blue-700">Upcoming</span>
              <span className="text-lg font-semibold text-blue-600">{events.filter(e => e.status === 'upcoming').length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-yellow-50/80 to-amber-50/80 rounded-xl">
              <span className="text-sm text-yellow-700">Highlighted</span>
              <span className="text-lg font-semibold text-yellow-600">{events.filter(e => e.highlighted).length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
