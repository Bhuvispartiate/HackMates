import { Mail, MapPin, Calendar, Award, Code, TrendingUp, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Badge } from './Badge';
import { useState, useEffect } from 'react';
import { getODRequestsByUser, createODRequest, ODRequest } from '../services/odRequestsService';
import { getUserById, getUserLeaderboard, User } from '../services/usersService';
import { useAuth } from '../contexts/AuthContext';

interface LeaderboardEntry {
  rank: number;
  name: string;
  department: string;
  score: number;
  badges: number;
  isSelf?: boolean;
}

export function ProfilePage() {
  const [odRequests, setODRequests] = useState<ODRequest[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const [showODForm, setShowODForm] = useState(false);
  const [odFormData, setODFormData] = useState({ eventName: '', eventDate: '' });
  useEffect(() => {
    fetchData();
  }, [currentUser]);

  const fetchData = async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const [userData, odData, leaderboardData] = await Promise.all([
        getUserById(currentUser.uid),
        getODRequestsByUser(currentUser.uid),
        getUserLeaderboard(20)
      ]);

      setUser(userData);
      setODRequests(odData);

      // Convert leaderboard data and mark current user
      const formattedLeaderboard = leaderboardData.map((u, idx) => ({
        rank: idx + 1,
        name: u.name,
        department: u.department,
        score: u.score || 0,
        badges: u.badges?.length || 0,
        isSelf: u.id === currentUser.uid
      }));
      setLeaderboard(formattedLeaderboard);
    } catch (error) {
      console.error('Failed to fetch profile data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleODSubmit = async () => {
    if (!currentUser || !odFormData.eventName || !odFormData.eventDate) return;

    try {
      await createODRequest({
        userId: currentUser.uid,
        eventName: odFormData.eventName,
        eventDate: odFormData.eventDate,
        submittedOn: new Date().toISOString(),
        status: 'pending'
      });

      setShowODForm(false);
      setODFormData({ eventName: '', eventDate: '' });
      fetchData();
    } catch (error) {
      console.error('Failed to submit OD request:', error);
    }
  };

    const statusConfig = {
    approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', text: 'Approved' },
    pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', text: 'Pending' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', text: 'Rejected' },
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-8">
          <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-8 animate-pulse">
            <div className="h-32 bg-gray-300/50 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center p-8 bg-white/50 backdrop-blur-xl rounded-2xl">
        <p className="text-gray-600">User profile not found.</p>
      </div>
    );
  }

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
                <span className="text-white text-xl sm:text-2xl font-semibold">{user.name.substring(0, 2).toUpperCase()}</span>
              </div>
              <div className="flex-1 w-full sm:mt-2">
                <h1 className="text-gray-900 font-semibold text-xl sm:text-2xl">{user.name}</h1>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-2 flex-wrap">
                  {user.badges && user.badges.map((badge, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-full text-xs font-semibold">
                      {badge}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mt-3 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span>{user.department}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span>{user.registerNumber}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Known */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-4">
            <Code className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
            <h2 className="text-gray-900 font-semibold text-base sm:text-lg">Tech Stack Known</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {user.techStack && user.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-gradient-to-r from-white/60 to-blue-50/40 backdrop-blur-md rounded-xl border border-white/60 hover:border-blue-300 hover:scale-105 transition-all duration-300 cursor-pointer text-xs sm:text-sm text-gray-900 font-semibold"
              >
                {tech}
              </span>
            ))}
            {(!user.techStack || user.techStack.length === 0) && (
              <p className="text-sm text-gray-500">No tech stack added yet.</p>
            )}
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
          
          {!showODForm ? (
            <button
              onClick={() => setShowODForm(true)}
              className="mt-4 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-sm hover:scale-105"
            >
              Submit New OD Request
            </button>
          ) : (
            <div className="mt-4 p-4 bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 space-y-3">
              <h4 className="font-semibold text-gray-900 text-sm">New OD Request</h4>
              <input
                type="text"
                placeholder="Event Name"
                value={odFormData.eventName}
                onChange={(e) => setODFormData({ ...odFormData, eventName: e.target.value })}
                className="w-full px-3 py-2 bg-white/80 backdrop-blur-md border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <input
                type="text"
                placeholder="Event Date"
                value={odFormData.eventDate}
                onChange={(e) => setODFormData({ ...odFormData, eventDate: e.target.value })}
                className="w-full px-3 py-2 bg-white/80 backdrop-blur-md border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleODSubmit}
                  className="flex-1 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
                >
                  Submit
                </button>
                <button
                  onClick={() => {
                    setShowODForm(false);
                    setODFormData({ eventName: '', eventDate: '' });
                  }}
                  className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-3 sm:space-y-4">
        {/* Stats */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Activity Stats</h3>
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Current Streak</span>
              <span className="text-base sm:text-lg font-semibold text-gray-900">{user.dailyStreak?.currentStreak || 0}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Total Submissions</span>
              <span className="text-base sm:text-lg font-semibold text-gray-900">{user.dailyStreak?.totalSubmissions || 0}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-amber-700 font-medium">Score</span>
              <span className="text-base sm:text-lg font-semibold text-amber-600">{user.score || 0}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-blue-700 font-medium">Badges Earned</span>
              <span className="text-base sm:text-lg font-semibold text-blue-600">{user.badges?.length || 0}</span>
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
            <h3 className="font-semibold text-sm sm:text-base">Achievements</h3>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-blue-100">
            {user.badges && user.badges.length > 0 ? (
              user.badges.map((badge, idx) => (
                <p key={idx}>🏆 {badge}</p>
              ))
            ) : (
              <p>No achievements yet. Keep participating!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}