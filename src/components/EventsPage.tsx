import { Calendar, MapPin, Users, ExternalLink, Clock, IndianRupee } from 'lucide-react';
import { useState } from 'react';

interface Event {
  id: string;
  name: string;
  organizingBody: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  date: string;
  eligibility: string;
  status: 'upcoming' | 'registration-open' | 'ongoing' | 'completed';
  category: 'inter-college' | 'external';
  description: string;
  registrationDeadline?: string;
  prizes?: string;
  highlighted?: boolean;
  registrationFee: number | 'FREE';
}

const events: Event[] = [
  {
    id: '1',
    name: 'HackIndia 2025',
    organizingBody: 'Indian Institute of Technology, Delhi',
    mode: 'Hybrid',
    date: 'January 20-21, 2025',
    eligibility: 'All undergraduate and postgraduate students',
    status: 'registration-open',
    category: 'external',
    description: 'National-level hackathon focusing on sustainable technology solutions and social impact.',
    registrationDeadline: 'January 10, 2025',
    prizes: 'Total Prize Pool: ₹5,00,000',
    highlighted: true,
    registrationFee: 499,
  },
  {
    id: '2',
    name: 'Inter-College Tech Symposium',
    organizingBody: 'Tech Club Consortium',
    mode: 'Offline',
    date: 'January 15, 2025',
    eligibility: 'Students from affiliated colleges',
    status: 'registration-open',
    category: 'inter-college',
    description: 'Multi-event technical symposium including coding competitions, robotics challenges, and technical paper presentations.',
    registrationDeadline: 'January 8, 2025',
    highlighted: true,
    registrationFee: 'FREE',
  },
  {
    id: '3',
    name: 'Google Cloud Innovators Challenge',
    organizingBody: 'Google Cloud',
    mode: 'Online',
    date: 'February 1-28, 2025',
    eligibility: 'Open to all students worldwide',
    status: 'upcoming',
    category: 'external',
    description: 'Build innovative solutions using Google Cloud Platform. Mentorship and credits provided.',
    registrationDeadline: 'January 25, 2025',
    prizes: 'GCP Credits + Internship Opportunities',
    registrationFee: 'FREE',
  },
  {
    id: '4',
    name: 'Regional Robotics Championship',
    organizingBody: 'State Technical University',
    mode: 'Offline',
    date: 'January 28-29, 2025',
    eligibility: 'Engineering students from state universities',
    status: 'registration-open',
    category: 'inter-college',
    description: 'Competitive robotics event featuring autonomous navigation, line following, and combat robotics.',
    registrationDeadline: 'January 18, 2025',
    prizes: 'Winner: ₹1,00,000 | Runner-up: ₹50,000',
    registrationFee: 299,
  },
  {
    id: '5',
    name: 'Smart India Hackathon 2025',
    organizingBody: 'Ministry of Education, Govt. of India',
    mode: 'Hybrid',
    date: 'March 5-6, 2025',
    eligibility: 'Teams of 6 students from recognized institutions',
    status: 'upcoming',
    category: 'external',
    description: 'Nationwide hackathon to solve pressing problems across various government sectors.',
    prizes: 'Winner: ₹1,00,000 per team',
    highlighted: true,
    registrationFee: 'FREE',
  },
  {
    id: '6',
    name: 'Data Science Workshop & Competition',
    organizingBody: 'College Data Science Club',
    mode: 'Offline',
    date: 'December 27, 2024',
    eligibility: 'All college students',
    status: 'ongoing',
    category: 'inter-college',
    description: 'Hands-on workshop followed by a competitive data analysis challenge using real-world datasets.',
    registrationFee: 'FREE',
  },
  {
    id: '7',
    name: 'CodeChef Campus Chapter Challenge',
    organizingBody: 'CodeChef',
    mode: 'Online',
    date: 'February 10, 2025',
    eligibility: 'All students',
    status: 'registration-open',
    category: 'external',
    description: 'Competitive programming contest with algorithmic problem solving challenges.',
    registrationDeadline: 'February 5, 2025',
    prizes: 'Cash Prizes + CodeChef Goodies',
    registrationFee: 199,
  },
  {
    id: '8',
    name: 'Campus Innovation Summit',
    organizingBody: 'Engineering Students Association',
    mode: 'Offline',
    date: 'January 25, 2025',
    eligibility: 'College students only',
    status: 'registration-open',
    category: 'inter-college',
    description: 'Showcase innovative projects and compete for best innovation awards.',
    registrationDeadline: 'January 20, 2025',
    prizes: 'Winner: ₹25,000',
    registrationFee: 'FREE',
  },
];

const statusConfig = {
  'upcoming': { text: 'Upcoming', color: 'bg-gradient-to-r from-gray-500 to-gray-600' },
  'registration-open': { text: 'Registration Open', color: 'bg-gradient-to-r from-green-500 to-green-600' },
  'ongoing': { text: 'Ongoing', color: 'bg-gradient-to-r from-blue-500 to-blue-600' },
  'completed': { text: 'Completed', color: 'bg-gradient-to-r from-gray-400 to-gray-500' },
};

export function EventsPage() {
  const [activeTab, setActiveTab] = useState<'inter-college' | 'external'>('inter-college');
  const [filters, setFilters] = useState({
    freeOnly: false,
    online: true,
    offline: true,
  });

  const toggleFilter = (filterKey: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [filterKey]: !prev[filterKey] }));
  };
  
  const filteredEvents = events
    .filter((e) => e.category === activeTab)
    .filter((e) => e.status !== 'ongoing') // Hide ongoing events
    .filter((e) => {
      // Free events filter
      if (filters.freeOnly) {
        return e.registrationFee === 'FREE';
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
          <span className={`${statusConfig[event.status].color} text-white px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shadow-sm`}>
            {statusConfig[event.status].text}
          </span>
          {event.registrationFee === 'FREE' ? (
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
        {event.status === 'registration-open' && (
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
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-green-50/80 to-emerald-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-green-700 font-medium">Registration Open</span>
              <span className="text-lg sm:text-xl font-semibold text-green-600">
                {events.filter(e => e.status === 'registration-open').length}
              </span>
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
                {events.filter(e => e.registrationFee === 'FREE').length}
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