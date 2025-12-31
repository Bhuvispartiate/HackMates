import { Pin, ThumbsUp, Share2, Heart } from 'lucide-react';
import { Badge } from './Badge';
import { useState, useEffect } from 'react';
import { getAnnouncements, updateReactions, Announcement } from '../services/announcementsService';

export function AnnouncementPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const data = await getAnnouncements();
      // Sort to show pinned announcements first
      const sorted = data.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return 0;
      });
      setAnnouncements(sorted);
    } catch (error) {
      console.error('Failed to fetch announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReaction = async (announcementId: string, type: 'acknowledged' | 'interested') => {
    const announcement = announcements.find(a => a.id === announcementId);
    if (!announcement) return;

    const newReactions = {
      ...announcement.reactions,
      [type]: announcement.reactions[type] + 1
    };

    try {
      await updateReactions(announcementId, newReactions);
      setAnnouncements(prev =>
        prev.map(a =>
          a.id === announcementId
            ? { ...a, reactions: newReactions }
            : a
        )
      );
    } catch (error) {
      console.error('Failed to update reaction:', error);
    }
  };
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-8">
          <div className="space-y-3 sm:space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="h-20 bg-gray-300/50 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      {/* Main Feed */}
      <div className="lg:col-span-8">
        <div className="space-y-3 sm:space-y-4">
          {announcements.length === 0 ? (
            <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-8 text-center">
              <p className="text-gray-600">No announcements yet.</p>
            </div>
          ) : (
            announcements.map((announcement) => (
            <div key={announcement.id} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.01] overflow-hidden">
              {/* Header */}
              <div className="p-3 sm:p-4 border-b border-white/50 bg-gradient-to-r from-white/30 to-transparent">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-2 sm:gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 rounded-2xl shadow-lg flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                      <span className="text-white font-semibold text-sm sm:text-base">{announcement.clubLogo}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-gray-900 font-semibold text-sm sm:text-base truncate">{announcement.clubName}</h3>
                        {announcement.isPinned && (
                          <Pin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 fill-blue-600 flex-shrink-0 animate-pulse" />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                        {announcement.authorName}
                        <span className="mx-1.5">•</span>
                        <span className="inline-block">
                          <Badge 
                            text={announcement.authorRole === 'lead' ? 'Lead' : 'Organizer'} 
                            variant={announcement.authorRole}
                          />
                        </span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{announcement.timestamp}</p>
                    </div>
                  </div>
                  {announcement.badge && announcement.badgeText && (
                    <div className="flex-shrink-0">
                      <Badge text={announcement.badgeText} variant={announcement.badge} />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4 bg-white/30 backdrop-blur-md">
                <p className="text-gray-800 leading-relaxed text-sm sm:text-base">{announcement.content}</p>
              </div>

              {/* Reactions Summary */}
              <div className="px-3 sm:px-4 py-3 border-t border-white/50 flex items-center justify-center text-xs sm:text-sm text-gray-600 bg-gradient-to-r from-gray-50/60 to-blue-50/60 backdrop-blur-md">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                    <span className="hidden xs:inline">{announcement.reactions.acknowledged} Acknowledged</span>
                    <span className="xs:hidden">{announcement.reactions.acknowledged}</span>
                  </span>
                  <span className="flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer">
                    <span>{announcement.reactions.interested}</span>
                    <span className="hidden sm:inline">Interested</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-2 sm:px-4 py-2 flex items-center justify-around bg-white/40 backdrop-blur-md border-t border-white/50">
                <button
                  onClick={() => handleReaction(announcement.id, 'acknowledged')}
                  className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-105 hover:text-blue-600"
                >
                  <ThumbsUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="text-xs sm:text-sm hidden xs:inline">Acknowledge</span>
                </button>
                <button className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 hover:scale-105 hover:text-blue-600">
                  <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="text-xs sm:text-sm hidden xs:inline">Share</span>
                </button>
              </div>
            </div>
            ))
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-3 sm:space-y-4">
        {/* Quick Links */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-3 sm:p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Quick Links</h3>
          <div className="space-y-2">
            <a href="#" className="block text-xs sm:text-sm text-blue-700 hover:text-blue-900 hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300 hover:translate-x-1">Submit OD Request</a>
            <a href="#" className="block text-xs sm:text-sm text-blue-700 hover:text-blue-900 hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300 hover:translate-x-1">View Event Calendar</a>
            <a href="#" className="block text-xs sm:text-sm text-blue-700 hover:text-blue-900 hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300 hover:translate-x-1">Club Guidelines</a>
            <a href="#" className="block text-xs sm:text-sm text-blue-700 hover:text-blue-900 hover:bg-white/60 backdrop-blur-md p-2 rounded-xl transition-all duration-300 hover:translate-x-1">Contact Core Team</a>
          </div>
        </div>

        {/* Active Clubs */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-3 sm:p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Active Clubs</h3>
          <div className="space-y-2.5 sm:space-y-3">
            {['Tech Club', 'Hackathon Committee', 'Robotics Club', 'Data Science Club', 'Web Dev Club'].map((club) => (
              <div key={club} className="flex items-center gap-2 p-2 hover:bg-white/60 backdrop-blur-md rounded-xl transition-all duration-300 cursor-pointer hover:translate-x-1">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md flex items-center justify-center text-white text-xs flex-shrink-0 hover:scale-110 transition-transform duration-300">
                  {club.substring(0, 2).toUpperCase()}
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-medium">{club}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}