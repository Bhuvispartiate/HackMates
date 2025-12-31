import React, { useState, useEffect } from 'react';
import { Pin, Trash2, Edit2, Plus } from 'lucide-react';
import { getAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement, togglePin, Announcement } from '../../services/announcementsService';

export function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Announcement>>({
    clubLogo: '',
    clubName: '',
    authorName: '',
    authorRole: 'lead',
    content: '',
    badge: undefined,
    badgeText: '',
    isPinned: false,
    reactions: { acknowledged: 0, interested: 0 }
  });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const data = await getAnnouncements();
      setAnnouncements(data);
    } catch (error) {
      console.error('Failed to fetch announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const announcementData: Omit<Announcement, 'id'> = {
        clubLogo: formData.clubLogo || '',
        clubName: formData.clubName || '',
        authorName: formData.authorName || '',
        authorRole: formData.authorRole || 'lead',
        timestamp: new Date().toISOString(),
        content: formData.content || '',
        badge: formData.badge,
        badgeText: formData.badgeText,
        isPinned: formData.isPinned || false,
        reactions: { acknowledged: 0, interested: 0 }
      };

      if (editingId) {
        await updateAnnouncement(editingId, announcementData);
      } else {
        await createAnnouncement(announcementData);
      }

      resetForm();
      fetchAnnouncements();
    } catch (error) {
      console.error('Failed to save announcement:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this announcement?')) return;
    try {
      await deleteAnnouncement(id);
      fetchAnnouncements();
    } catch (error) {
      console.error('Failed to delete announcement:', error);
    }
  };

  const handleTogglePin = async (id: string, currentPinned: boolean) => {
    try {
      await togglePin(id, !currentPinned);
      fetchAnnouncements();
    } catch (error) {
      console.error('Failed to toggle pin:', error);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      clubLogo: '',
      clubName: '',
      authorName: '',
      authorRole: 'lead',
      content: '',
      badge: undefined,
      badgeText: '',
      isPinned: false,
      reactions: { acknowledged: 0, interested: 0 }
    });
  };

  const startEdit = (announcement: Announcement) => {
    setEditingId(announcement.id);
    setFormData(announcement);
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
      {/* Main Content */}
      <div className="lg:col-span-8">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Announcements Management</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Create Announcement
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="mb-6 p-6 bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 space-y-4">
              <h3 className="font-semibold text-gray-900">{editingId ? 'Edit' : 'Create'} Announcement</h3>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Club Logo (2 letters)"
                  value={formData.clubLogo}
                  onChange={(e) => setFormData({ ...formData, clubLogo: e.target.value })}
                  maxLength={2}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Club Name"
                  value={formData.clubName}
                  onChange={(e) => setFormData({ ...formData, clubName: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Author Name"
                  value={formData.authorName}
                  onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={formData.authorRole}
                  onChange={(e) => setFormData({ ...formData, authorRole: e.target.value as 'lead' | 'organizer' })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="lead">Lead</option>
                  <option value="organizer">Organizer</option>
                </select>
              </div>

              <textarea
                placeholder="Announcement Content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={4}
                maxLength={1000}
                className="w-full px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="grid grid-cols-2 gap-4">
                <select
                  value={formData.badge || ''}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value as any || undefined })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">No Badge</option>
                  <option value="important">Important</option>
                  <option value="event">Event</option>
                  <option value="result">Result</option>
                </select>
                <input
                  type="text"
                  placeholder="Badge Text (optional)"
                  value={formData.badgeText}
                  onChange={(e) => setFormData({ ...formData, badgeText: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.isPinned}
                  onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Pin announcement</span>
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

          {/* Announcements List */}
          <div className="space-y-4">
            {announcements.map(announcement => (
              <div key={announcement.id} className="bg-white/60 backdrop-blur-md border border-white/60 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex gap-3 flex-1">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">{announcement.clubLogo}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{announcement.clubName}</h3>
                        {announcement.isPinned && <Pin className="w-4 h-4 text-blue-600 fill-blue-600" />}
                      </div>
                      <p className="text-sm text-gray-600">{announcement.authorName} • {announcement.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleTogglePin(announcement.id, announcement.isPinned)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                      title={announcement.isPinned ? 'Unpin' : 'Pin'}
                    >
                      <Pin className={`w-4 h-4 ${announcement.isPinned ? 'text-blue-600 fill-blue-600' : 'text-gray-600'}`} />
                    </button>
                    <button
                      onClick={() => startEdit(announcement)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(announcement.id)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-2">{announcement.content}</p>
                {announcement.badge && (
                  <span className={`inline-block px-2 py-1 rounded-lg text-xs font-semibold ${
                    announcement.badge === 'important' ? 'bg-red-100 text-red-700' :
                    announcement.badge === 'event' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {announcement.badgeText}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Statistics</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 rounded-xl">
              <span className="text-sm text-gray-700">Total</span>
              <span className="text-lg font-semibold">{announcements.length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-xl">
              <span className="text-sm text-blue-700">Pinned</span>
              <span className="text-lg font-semibold text-blue-600">{announcements.filter(a => a.isPinned).length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
