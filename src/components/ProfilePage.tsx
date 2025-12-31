import { Mail, MapPin, Calendar, Award, Code, TrendingUp, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Badge } from './Badge';

interface ODRequest {
  id: string;
  eventName: string;
  eventDate: string;
  submittedOn: string;
  status: 'approved' | 'pending' | 'rejected';
  approvedBy?: string;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  department: string;
  score: number;
  badges: number;
  isSelf?: boolean;
}

const odRequests: ODRequest[] = [
  {
    id: '1',
    eventName: 'HackInnovate 2024',
    eventDate: 'December 15-16, 2024',
    submittedOn: 'December 10, 2024',
    status: 'approved',
    approvedBy: 'Dr. Rajesh Kumar',
  },
  {
    id: '2',
    eventName: 'Tech Summit 2025',
    eventDate: 'January 20-21, 2025',
    submittedOn: 'December 18, 2024',
    status: 'pending',
  },
  {
    id: '3',
    eventName: 'Inter-College Robotics Challenge',
    eventDate: 'November 5, 2024',
    submittedOn: 'October 28, 2024',
    status: 'approved',
    approvedBy: 'Prof. Anita Sharma',
  },
];

const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Arjun Mehta', department: 'Computer Science', score: 2450, badges: 8 },
  { rank: 2, name: 'Priya Sharma', department: 'Information Technology', score: 2380, badges: 7 },
  { rank: 3, name: 'Rahul Verma', department: 'Electronics', score: 2210, badges: 6 },
  { rank: 4, name: 'Amit Kumar', department: 'Computer Science', score: 2050, badges: 5, isSelf: true },
  { rank: 5, name: 'Sneha Reddy', department: 'Computer Science', score: 1980, badges: 6 },
  { rank: 6, name: 'Karthik Iyer', department: 'Mechanical', score: 1890, badges: 5 },
  { rank: 7, name: 'Divya Patel', department: 'Information Technology', score: 1850, badges: 4 },
  { rank: 8, name: 'Rohan Das', department: 'Computer Science', score: 1780, badges: 4 },
];

const techStack = {
  Frontend: [
    { name: 'React', level: 'Advanced' },
    { name: 'TypeScript', level: 'Advanced' },
    { name: 'Tailwind CSS', level: 'Intermediate' },
    { name: 'Next.js', level: 'Intermediate' },
  ],
  Backend: [
    { name: 'Node.js', level: 'Advanced' },
    { name: 'Python', level: 'Advanced' },
    { name: 'Express', level: 'Advanced' },
    { name: 'FastAPI', level: 'Intermediate' },
  ],
  Cloud: [
    { name: 'AWS', level: 'Intermediate' },
    { name: 'Firebase', level: 'Advanced' },
    { name: 'Docker', level: 'Intermediate' },
  ],
  Data: [
    { name: 'MongoDB', level: 'Advanced' },
    { name: 'PostgreSQL', level: 'Intermediate' },
    { name: 'Pandas', level: 'Intermediate' },
  ],
};

const statusConfig = {
  approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', text: 'Approved' },
  pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', text: 'Pending' },
  rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', text: 'Rejected' },
};

export function ProfilePage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      {/* Main Content */}
      <div className="lg:col-span-8 space-y-4 sm:space-y-6">
        {/* Profile Header */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
          <div className="h-20 sm:h-24 bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-700"></div>
          <div className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 -mt-12 sm:-mt-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl border-4 border-white flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                <span className="text-white text-xl sm:text-2xl font-semibold">AK</span>
              </div>
              <div className="flex-1 w-full sm:mt-2">
                <h1 className="text-gray-900 font-semibold text-xl sm:text-2xl">Amit Kumar</h1>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-2 flex-wrap">
                  <Badge text="Core Member" variant="core" />
                  <Badge text="Top Contributor" variant="contributor" />
                  <Badge text="Winner" variant="winner" />
                </div>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mt-3 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span className="truncate">amit.kumar@techclub.edu</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span>Computer Science, Year 3</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span>Joined August 2023</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 sm:p-4 bg-gradient-to-r from-white/60 to-blue-50/60 backdrop-blur-md rounded-xl border border-white/60">
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                Core member of Tech Club with expertise in full-stack development and AI/ML. Active participant in hackathons and technical workshops. Passionate about building scalable solutions and contributing to open-source projects.
              </p>
            </div>
          </div>
        </div>

        {/* Tech Stack Known */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-4">
            <Code className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
            <h2 className="text-gray-900 font-semibold text-base sm:text-lg">Tech Stack Known</h2>
          </div>
          <div className="space-y-4 sm:space-y-5">
            {Object.entries(techStack).map(([category, skills]) => (
              <div key={category}>
                <h3 className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide mb-2 sm:mb-3 font-semibold">{category}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-white/60 to-blue-50/40 backdrop-blur-md rounded-xl border border-white/60 hover:border-blue-300 hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm text-gray-900 font-semibold">{skill.name}</span>
                      <span
                        className={`text-xs px-2 py-0.5 sm:py-1 rounded-md font-semibold ${
                          skill.level === 'Advanced'
                            ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                            : skill.level === 'Intermediate'
                            ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                            : 'bg-gray-300 text-gray-700'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OD Requests */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all duration-300">
          <h2 className="text-gray-900 font-semibold text-base sm:text-lg mb-4">OD Request History</h2>
          
          {/* Mobile View - Cards */}
          <div className="sm:hidden space-y-3">
            {odRequests.map((request) => {
              const status = statusConfig[request.status];
              const StatusIcon = status.icon;
              return (
                <div key={request.id} className="p-3 border border-white/60 bg-white/60 backdrop-blur-md rounded-xl hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm text-gray-900 font-semibold flex-1">{request.eventName}</p>
                    <div className={`flex items-center gap-1 ${status.color} ml-2`}>
                      <StatusIcon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-gray-600">
                    <p>Event: {request.eventDate}</p>
                    <p>Submitted: {request.submittedOn}</p>
                    {request.approvedBy && (
                      <p className="text-green-700">Approved by: {request.approvedBy}</p>
                    )}
                  </div>
                  <div className={`mt-2 px-2 py-1 ${status.bg} rounded text-xs font-semibold ${status.color} inline-block`}>
                    {status.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop View - Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/50">
                  <th className="text-left py-3 px-2 text-sm text-gray-600 font-semibold">Event Name</th>
                  <th className="text-left py-3 px-2 text-sm text-gray-600 font-semibold">Event Date</th>
                  <th className="text-left py-3 px-2 text-sm text-gray-600 font-semibold">Submitted On</th>
                  <th className="text-left py-3 px-2 text-sm text-gray-600 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {odRequests.map((request) => {
                  const status = statusConfig[request.status];
                  const StatusIcon = status.icon;
                  return (
                    <tr key={request.id} className="border-b border-white/30 hover:bg-white/40 backdrop-blur-md transition-all">
                      <td className="py-3 px-2">
                        <div>
                          <p className="text-sm text-gray-900 font-semibold">{request.eventName}</p>
                          {request.approvedBy && (
                            <p className="text-xs text-gray-500 mt-1">Approved by: {request.approvedBy}</p>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">{request.eventDate}</td>
                      <td className="py-3 px-2 text-sm text-gray-700">{request.submittedOn}</td>
                      <td className="py-3 px-2">
                        <div className={`flex items-center gap-1.5 ${status.color}`}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="text-sm font-semibold">{status.text}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-sm hover:scale-105">
            Submit New OD Request
          </button>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-3 sm:space-y-4">
        {/* Stats */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Activity Stats</h3>
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Events Participated</span>
              <span className="text-base sm:text-lg font-semibold text-gray-900">24</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Projects Submitted</span>
              <span className="text-base sm:text-lg font-semibold text-gray-900">8</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-amber-700 font-medium">Hackathons Won</span>
              <span className="text-base sm:text-lg font-semibold text-amber-600">3</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-blue-700 font-medium">Badges Earned</span>
              <span className="text-base sm:text-lg font-semibold text-blue-600">5</span>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
            <h3 className="text-gray-900 font-semibold text-sm sm:text-base">Club Leaderboard</h3>
          </div>
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center gap-2 sm:gap-3 p-2 rounded-xl transition-all duration-300 ${
                  entry.isSelf ? 'bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-md ring-2 ring-blue-300 scale-105' : 'bg-white/40 backdrop-blur-md hover:bg-white/60 hover:scale-105'
                }`}
              >
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg font-semibold text-xs sm:text-sm shadow-sm ${
                    entry.rank === 1
                      ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white'
                      : entry.rank === 2
                      ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-700'
                      : entry.rank === 3
                      ? 'bg-gradient-to-br from-orange-400 to-orange-500 text-white'
                      : 'bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700'
                  }`}
                >
                  {entry.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs sm:text-sm font-semibold truncate ${entry.isSelf ? 'text-blue-900' : 'text-gray-900'}`}>
                    {entry.name}
                  </p>
                  <p className="text-xs text-gray-600 truncate">{entry.department}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs sm:text-sm font-semibold text-gray-900">{entry.score}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-600 justify-end">
                    <Award className="w-3 h-3" />
                    {entry.badges}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-br from-blue-600/90 via-blue-600/90 to-indigo-700/90 backdrop-blur-xl text-white rounded-2xl shadow-xl p-4 border border-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            <h3 className="font-semibold text-sm sm:text-base">Recent Achievements</h3>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-blue-100">
            <p>🏆 Won HackInnovate 2024</p>
            <p>⭐ Reached Top 5 in Leaderboard</p>
            <p>🎯 Completed 20+ Events</p>
          </div>
        </div>
      </div>
    </div>
  );
}