import { Calendar, Upload, Users, CheckCircle, Flame, Trophy, Clock, FileText, Award } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getTasks, getSubmissionsByUser, createSubmission, incrementTaskSubmissions, Task, Submission } from '../services/tasksService';
import { useAuth } from '../contexts/AuthContext';
import { getUserById, updateDailyStreak, DailyStreak } from '../services/usersService';

export function DailyTaskPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [mySubmissions, setMySubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const [dailyStreak, setDailyStreak] = useState<DailyStreak | null>(null);
  const difficultyConfig = {
  Easy: { color: 'bg-gradient-to-r from-green-500 to-green-600', text: 'text-green-700', bg: 'bg-green-50/80' },
  Medium: { color: 'bg-gradient-to-r from-amber-500 to-amber-600', text: 'text-amber-700', bg: 'bg-amber-50/80' },
  Hard: { color: 'bg-gradient-to-r from-red-500 to-red-600', text: 'text-red-700', bg: 'bg-red-50/80' },
};

  const statusConfig = {
    pending: { text: 'Under Review', color: 'text-amber-600', bg: 'bg-amber-50/80' },
    approved: { text: 'Approved', color: 'text-green-600', bg: 'bg-green-50/80' },
    rejected: { text: 'Rejected', color: 'text-red-600', bg: 'bg-red-50/80' },
  };

  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [registerNumbers, setRegisterNumbers] = useState(['', '', '', '', '']);
  const [fileURL, setFileURL] = useState('');

  useEffect(() => {
    fetchData();
  }, [currentUser]);

  const fetchData = async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const [tasksData, submissionsData, userData] = await Promise.all([
        getTasks(),
        getSubmissionsByUser(currentUser.uid),
        getUserById(currentUser.uid)
      ]);
      setTasks(tasksData);
      setMySubmissions(submissionsData);
      if (userData) {
        setDailyStreak(userData.dailyStreak);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterNumberChange = (index: number, value: string) => {
    const newNumbers = [...registerNumbers];
    newNumbers[index] = value;
    setRegisterNumbers(newNumbers);
  };

  const handleSubmit = async () => {
    if (!currentUser || !tasks[0] || !fileURL.trim()) return;

    try {
      const todayTask = tasks[0];
      const submission: Omit<Submission, 'id'> = {
        taskId: todayTask.id,
        taskTitle: todayTask.title,
        submittedOn: new Date().toISOString(),
        teamMembers: registerNumbers.filter(r => r.trim()),
        status: 'pending',
        fileURL: fileURL
      };

      await createSubmission(submission);
      await incrementTaskSubmissions(todayTask.id);

      // Update streak
      if (dailyStreak) {
        const newStreak: Partial<DailyStreak> = {
          ...dailyStreak,
          currentStreak: dailyStreak.currentStreak + 1,
          lastSubmissionDate: new Date().toISOString().split('T')[0],
          totalSubmissions: dailyStreak.totalSubmissions + 1,
          canSubmitToday: false
        };
        await updateDailyStreak(currentUser.uid, newStreak);
        setDailyStreak(newStreak as DailyStreak);
      }

      setShowSubmissionForm(false);
      setRegisterNumbers(['', '', '', '', '']);
      setFileURL('');

      // Refresh data
      fetchData();
    } catch (error) {
      console.error('Failed to submit:', error);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-8">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="h-32 bg-gray-300/50 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const todayTask = tasks[0]; // Today's task is the first one

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      {/* Main Content */}
      <div className="lg:col-span-8 space-y-4 sm:space-y-5">
        {/* Page Header */}
        <div className="mb-4 sm:mb-5">
          <h1 className="text-gray-900 font-semibold text-lg sm:text-xl">Daily Task Challenge</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Solve daily problem statements to maintain your streak</p>
        </div>

        {/* Today's Task - Highlighted */}
        <div className="bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 backdrop-blur-xl border-2 border-blue-400/50 rounded-2xl shadow-2xl overflow-hidden ring-2 ring-blue-100/50 hover:shadow-3xl transition-all duration-300">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-300" />
                <h3 className="text-white font-semibold text-base sm:text-lg">Today's Challenge</h3>
              </div>
              <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-semibold">
                NEW
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-white/60 backdrop-blur-md">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <h4 className="text-gray-900 font-semibold text-base sm:text-lg mb-2">{todayTask.title}</h4>
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className={`${difficultyConfig[todayTask.difficulty].color} text-white px-3 py-1 rounded-lg text-xs font-semibold shadow-sm`}>
                    {todayTask.difficulty}
                  </span>
                  <span className="text-xs text-gray-600">Posted by {todayTask.postedBy}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-800 leading-relaxed mb-4 bg-white/60 backdrop-blur-sm p-3 rounded-xl border border-white/60">
              {todayTask.description}
            </p>

            <div className="flex items-center gap-4 mb-4 text-xs sm:text-sm text-gray-600 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>{todayTask.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gray-500" />
                <span>Deadline: {todayTask.deadline}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-gray-500" />
                <span>{todayTask.submissions} submissions</span>
              </div>
            </div>

            {!showSubmissionForm ? (
              <button
                onClick={() => setShowSubmissionForm(true)}
                disabled={!dailyStreak || !dailyStreak.canSubmitToday}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg ${
                  dailyStreak && dailyStreak.canSubmitToday
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-2xl hover:-translate-y-1'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {dailyStreak && dailyStreak.canSubmitToday ? 'Submit Solution' : 'Already Submitted Today'}
              </button>
            ) : (
              <div className="space-y-4 bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-md p-4 rounded-xl border border-white/60">
                <h5 className="font-semibold text-gray-900 text-sm">Submit Your Solution</h5>
                
                {/* Team Members Register Numbers */}
                <div>
                  <label className="block text-xs text-gray-600 mb-2 font-semibold">Team Members Register Numbers (5 Students)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {registerNumbers.map((num, index) => (
                      <input
                        key={index}
                        type="text"
                        placeholder={`Student ${index + 1} Register Number`}
                        value={num}
                        onChange={(e) => handleRegisterNumberChange(index, e.target.value)}
                        className="px-3 py-2 bg-white/80 backdrop-blur-md border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all"
                      />
                    ))}
                  </div>
                </div>

                {/* File URL */}
                <div>
                  <label className="block text-xs text-gray-600 mb-2 font-semibold">Solution File URL</label>
                  <input
                    type="text"
                    placeholder="Enter file URL (e.g., Google Drive link)"
                    value={fileURL}
                    onChange={(e) => setFileURL(e.target.value)}
                    className="w-full px-3 py-2 bg-white/80 backdrop-blur-md border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 transition-all"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={handleSubmit}
                    disabled={!fileURL.trim() || registerNumbers.some(num => !num.trim())}
                    className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      fileURL.trim() && !registerNumbers.some(num => !num.trim())
                        ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-lg hover:scale-105'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Submit
                  </button>
                  <button
                    onClick={() => {
                      setShowSubmissionForm(false);
                      setRegisterNumbers(['', '', '', '', '']);
                      setFileURL('');
                    }}
                    className="flex-1 py-2.5 bg-gray-200 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-300 transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Previous Tasks */}
        <div>
          <h3 className="text-gray-900 font-semibold mb-3 text-base sm:text-lg">Previous Tasks</h3>
          <div className="space-y-3">
            {tasks.slice(1).map((task) => (
              <div key={task.id} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300 hover:scale-[1.01]">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <h4 className="text-gray-900 font-semibold text-sm sm:text-base">{task.title}</h4>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className={`${difficultyConfig[task.difficulty].color} text-white px-2.5 py-1 rounded-md text-xs font-semibold`}>
                        {task.difficulty}
                      </span>
                      <span className="text-xs text-gray-600">{task.date}</span>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-gray-700 mb-3 line-clamp-2">{task.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>{task.submissions} submissions</span>
                  <span>Posted by {task.postedBy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Submissions */}
        <div>
          <h3 className="text-gray-900 font-semibold mb-3 text-base sm:text-lg">My Submissions</h3>
          <div className="space-y-3">
            {mySubmissions.map((submission) => (
              <div key={submission.id} className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <h4 className="text-gray-900 font-semibold text-sm sm:text-base">{submission.taskTitle}</h4>
                    <p className="text-xs text-gray-600 mt-1">Submitted: {submission.submittedOn}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`${statusConfig[submission.status].bg} ${statusConfig[submission.status].color} px-3 py-1 rounded-md text-xs font-semibold`}>
                      {statusConfig[submission.status].text}
                    </span>
                    {submission.score && (
                      <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-md text-xs font-semibold">
                        Score: {submission.score}/100
                      </span>
                    )}
                  </div>
                </div>
                <div className="bg-gradient-to-r from-white/60 to-blue-50/40 backdrop-blur-sm rounded-xl p-3 border border-white/60">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-gray-600" />
                    <span className="text-xs font-semibold text-gray-700">Team Members:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {submission.teamMembers.map((member, idx) => (
                      <span key={idx} className="px-2 py-1 bg-white/60 backdrop-blur-md text-gray-700 rounded-md text-xs border border-white/60">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-3 sm:space-y-4">
        {/* Daily Streak Tracker */}
        <div className="bg-gradient-to-br from-orange-500/90 via-orange-600/90 to-red-600/90 backdrop-blur-xl text-white rounded-2xl shadow-xl p-4 sm:p-5 border border-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm sm:text-base">Daily Streak</h3>
            <Flame className="w-6 h-6 text-yellow-300 animate-pulse" />
          </div>
          
          {dailyStreak && (
            <>
              <div className="flex items-center justify-center mb-4">
                <div className="text-center">
                  <div className="text-5xl sm:text-6xl font-bold text-white mb-1">{dailyStreak.currentStreak}</div>
                  <p className="text-xs sm:text-sm text-orange-100">Day Streak 🔥</p>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 mb-3 space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-orange-100">Longest Streak</span>
                  <span className="font-semibold">{dailyStreak.longestStreak} days</span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-orange-100">Total Submissions</span>
                  <span className="font-semibold">{dailyStreak.totalSubmissions}</span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-orange-100">Last Submission</span>
                  <span className="font-semibold">{new Date(dailyStreak.lastSubmissionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
            </>
          )}

          {dailyStreak && dailyStreak.canSubmitToday ? (
            <div className="bg-green-500/80 backdrop-blur-md rounded-xl p-2.5 text-center">
              <p className="text-xs font-semibold">✅ Submit today to continue!</p>
            </div>
          ) : (
            <div className="bg-white/20 backdrop-blur-md rounded-xl p-2.5 text-center">
              <p className="text-xs font-semibold">🎉 Submitted for today!</p>
              <p className="text-xs text-orange-100 mt-1">Come back tomorrow</p>
            </div>
          )}
        </div>

        {/* Task Statistics */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4 hover:shadow-xl transition-all duration-300">
          <h3 className="text-gray-900 font-semibold mb-3 text-sm sm:text-base">Task Statistics</h3>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700 font-medium">Tasks Completed</span>
              <span className="text-base sm:text-lg font-semibold text-gray-900">{mySubmissions.length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-green-50/80 to-emerald-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-green-700 font-medium">Approved</span>
              <span className="text-base sm:text-lg font-semibold text-green-600">{mySubmissions.filter(s => s.status === 'approved').length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-amber-700 font-medium">Under Review</span>
              <span className="text-base sm:text-lg font-semibold text-amber-600">{mySubmissions.filter(s => s.status === 'pending').length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-md rounded-xl border border-white/60 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm text-blue-700 font-medium">Avg Score</span>
              <span className="text-base sm:text-lg font-semibold text-blue-600">
                {mySubmissions.filter(s => s.score).length > 0
                  ? Math.round(mySubmissions.filter(s => s.score).reduce((sum, s) => sum + (s.score || 0), 0) / mySubmissions.filter(s => s.score).length)
                  : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Leaderboard Preview */}
        <div className="bg-gradient-to-br from-blue-600/90 via-blue-600/90 to-indigo-700/90 backdrop-blur-xl text-white rounded-2xl shadow-xl p-4 border border-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            <h3 className="font-semibold text-sm sm:text-base">Top Performers</h3>
          </div>
          <div className="space-y-2">
            {[
              { rank: 1, name: 'Arjun Mehta', score: 98 },
              { rank: 2, name: 'Priya Sharma', score: 96 },
              { rank: 3, name: 'Rahul Verma', score: 94 },
            ].map((entry) => (
              <div key={entry.rank} className="flex items-center justify-between bg-white/20 backdrop-blur-md rounded-xl p-2">
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 flex items-center justify-center rounded-lg text-xs font-semibold ${
                    entry.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                    entry.rank === 2 ? 'bg-gray-300 text-gray-700' :
                    'bg-orange-400 text-orange-900'
                  }`}>
                    {entry.rank}
                  </span>
                  <span className="text-sm">{entry.name}</span>
                </div>
                <span className="text-sm font-semibold">{entry.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
