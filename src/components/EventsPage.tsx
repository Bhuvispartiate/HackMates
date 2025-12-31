import { Calendar, MapPin, Users, ExternalLink, Clock, IndianRupee } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getEvents, Event } from '../services/eventsService';

export function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<any>('inter-college');
  const [filters, setFilters] = useState({
    freeOnly: false,
    online: true,
    offline: true,
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getEvents();
      // Sort to show highlighted events first
      const sorted = data.sort((a, b) => {
        if (a.highlighted && !b.highlighted) return -1;
        if (!a.highlighted && b.highlighted) return 1;
        return 0;
      });
      setEvents(sorted);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFilter = (filterKey: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [filterKey]: !prev[filterKey] }));
  };

  const statusConfig: Record<string, { text: string; color: string }> = {
    'upcoming': { text: 'Upcoming', color: 'bg-gradient-to-r from-gray-500 to-gray-600' },
    'ongoing': { text: 'Ongoing', color: 'bg-gradient-to-r from-blue-500 to-blue-600' },
    'completed': { text: 'Completed', color: 'bg-gradient-to-r from-gray-400 to-gray-500' },
    'cancelled': { text: 'Cancelled', color: 'bg-gradient-to-r from-red-400 to-red-500' },
  };
  
  const filteredEvents = events
    .filter((e) => {
      // Free events filter
      if (filters.freeOnly) {
        return !e.registrationFee || e.registrationFee === 0;
      }
      return true;
    })
    .filter((e) => {
      // Mode filters (Online/Offline)
      if (!filters.online && !filters.offline) return false;
      
      if (e.mode === 'Online' && filters.online) return true;
      if (e.mode === 'Offline' && filters.offline) return true;
      if (e.mode === 'Hybrid' && (filters.online || filters.offline)) return true;
      
      return false;
    });

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-8">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="h-24 bg-gray-300/50 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const EventCard = ({ event }: { event: Event }) => (
    <div
      className={`backdrop-blur-xl border rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-3 sm:p-4 hover:scale-[1.01] ${
        event.highlighted
          ? 'bg-white/50 border-blue-400/50 ring-2 ring-blue-100/50'
          : 'bg-white/50 border-white/60'
      }`}
    >
      <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 font-semibold text-base sm:text-lg leading-tight">{event.name}</h3>
          <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-1">{event.organizingBody}</p>
        </div>
        <div className="flex flex-col gap-1.5 items-end flex-shrink-0">
          <span className={`${statusConfig[event.status]?.color || 'bg-gray-500'} text-white px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shadow-sm`}>
            {statusConfig[event.status]?.text || event.status}
          </span>
          {(!event.registrationFee || event.registrationFee === 0) ? (
            <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shadow-sm flex items-center gap-1">
              FREE
            </span>
          ) : (
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shadow-sm flex items-center gap-1">
              <IndianRupee className="w-3 h-3" />
              {event.registrationFee}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-1.5 sm:space-y-2 mb-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
          <span>{event.mode}</span>
        </div>
        <div className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
          <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0 mt-0.5" />
          <span className="line-clamp-1">{event.eligibility}</span>
        </div>
        {event.registrationDeadline && (
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
            <span className="line-clamp-1">Deadline: {event.registrationDeadline}</span>
          </div>
        )}
      </div>

      <p className="text-xs sm:text-sm text-gray-800 leading-relaxed mb-3 line-clamp-2 sm:line-clamp-none">{event.description}</p>

      {event.prizes && (
        <div className="bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur-sm border border-amber-200/50 rounded-lg p-2 sm:p-2.5 mb-3">
          <p className="text-xs sm:text-sm text-amber-900 font-semibold">{event.prizes}</p>
        </div>
      )}

      <div className="flex gap-2">
        {event.status === 'upcoming' && (
          <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 text-xs sm:text-sm hover:-translate-y-1">
            Register Now
          </button>
        )}
        <button className="flex items-center justify-center gap-1 px-3 sm:px-4 py-2 sm:py-2.5 border border-white/60 bg-white/40 backdrop-blur-md text-gray-700 rounded-xl hover:bg-white/60 transition-all duration-300 text-xs sm:text-sm font-medium hover:scale-105">
          <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span className="hidden xs:inline">Details</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      {/* Main Content */}
      <div className="lg:col-span-8 space-y-4 sm:space-y-5">
        {/* Dual Tab Filter */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-1.5 sm:p-2 hover:shadow-xl transition-all duration-300">
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            <button
              onClick={() => setActiveTab('inter-college')}
              className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === 'inter-college'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:bg-white/60 backdrop-blur-md'
              }`}
            >
              <span className="hidden sm:inline">Inter-College Events</span>
              <span className="sm:hidden">Inter-College</span>
              <span className={`ml-1.5 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs ${
                activeTab === 'inter-college' ? 'bg-white/20 backdrop-blur-md' : 'bg-gray-200'
              }`}>
                {events.filter(e => e.category === 'inter-college').length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('external')}
              className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === 'external'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:bg-white/60 backdrop-blur-md'
              }`}
            >
              <span className="hidden sm:inline">External Events</span>
              <span className="sm:hidden">External</span>
              <span className={`ml-1.5 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs ${
                activeTab === 'external' ? 'bg-white/20 backdrop-blur-md' : 'bg-gray-200'
              }`}>
                {events.filter(e => e.category === 'external').length}
              </span>
            </button>
          </div>
        </div>

        {/* Events Display */}
        <div>
          {/* Filter Buttons */}
          <div className="mb-3 sm:mb-4">
            <div className="flex flex-wrap gap-2 mb-3">
              <button
                onClick={() => toggleFilter('freeOnly')}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                  filters.freeOnly
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md'
                    : 'bg-gray-300/60 backdrop-blur-md border border-gray-400/40 text-gray-500 hover:bg-gray-400/60'
                }`}
              >
                Free Events Only
              </button>
              <button
                onClick={() => toggleFilter('online')}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                  filters.online
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md'
                    : 'bg-gray-300/60 backdrop-blur-md border border-gray-400/40 text-gray-500 hover:bg-gray-400/60'
                }`}
              >
                Online
              </button>
              <button
                onClick={() => toggleFilter('offline')}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                  filters.offline
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                    : 'bg-gray-300/60 backdrop-blur-md border border-gray-400/40 text-gray-500 hover:bg-gray-400/60'
                }`}
              >
                Offline
              </button>
            </div>
            
            <h2 className="text-gray-900 font-semibold text-lg sm:text-xl">
              {activeTab === 'inter-college' ? 'Inter-College Events' : 'External Hackathons & Competitions'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {activeTab === 'inter-college' 
                ? 'Events organized by college clubs and affiliated institutions'
                : 'National and international events open to all students'}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-8 text-center">
                <p className="text-gray-500 text-sm">No events available in this category</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-3 sm:space-y-4">
        {/* Calendar Summary */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-3 sm:p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">This Month</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Total Events</span>
              <span className="text-lg sm:text-xl font-semibold text-gray-900">{events.length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-blue-700 font-medium">Upcoming</span>
              <span className="text-lg sm:text-xl font-semibold text-blue-600">
                {events.filter(e => e.status === 'upcoming').length}
              </span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-emerald-50/80 to-green-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-emerald-700 font-medium">Free Events</span>
              <span className="text-lg sm:text-xl font-semibold text-emerald-600">
                {events.filter(e => !e.registrationFee || e.registrationFee === 0).length}
              </span>
            </div>
          </div>
        </div>

        {/* Submit Event */}
        <div className="bg-gradient-to-br from-blue-600/90 via-blue-600/90 to-indigo-700/90 backdrop-blur-xl text-white rounded-2xl shadow-xl p-4 sm:p-5 border border-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Organize an Event</h3>
          <p className="text-xs sm:text-sm text-blue-100 mb-3">Submit your event proposal for club approval</p>
          <button className="w-full bg-white/95 backdrop-blur-md text-blue-700 px-4 py-2.5 rounded-xl font-semibold hover:bg-white hover:shadow-lg transition-all duration-300 shadow-sm text-sm hover:scale-105">
            Submit Proposal
          </button>
        </div>
      </div>
    </div>
  );
}