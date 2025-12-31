import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, CheckCircle, XCircle } from 'lucide-react';
import { getTasks, createTask, updateTask, deleteTask, getSubmissions, updateSubmission, Task, Submission } from '../../services/tasksService';

export function AdminTasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submissionFilter, setSubmissionFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [taskFormData, setTaskFormData] = useState<Partial<Task>>({
    date: '',
    title: '',
    description: '',
    difficulty: 'Easy',
    postedBy: '',
    deadline: '',
    submissions: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksData, submissionsData] = await Promise.all([
        getTasks(),
        getSubmissions()
      ]);
      setTasks(tasksData);
      setSubmissions(submissionsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskSubmit = async () => {
    try {
      const data: Omit<Task, 'id'> = {
        date: taskFormData.date || new Date().toISOString(),
        title: taskFormData.title || '',
        description: taskFormData.description || '',
        difficulty: taskFormData.difficulty || 'Easy',
        postedBy: taskFormData.postedBy || 'Admin',
        deadline: taskFormData.deadline || '',
        submissions: 0
      };

      if (editingId) {
        await updateTask(editingId, data);
      } else {
        await createTask(data);
      }

      resetTaskForm();
      fetchData();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      fetchData();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleApproveSubmission = async (id: string, score: number) => {
    try {
      await updateSubmission(id, { status: 'approved', score });
      fetchData();
    } catch (error) {
      console.error('Failed to approve submission:', error);
    }
  };

  const handleRejectSubmission = async (id: string) => {
    if (!confirm('Reject this submission?')) return;
    try {
      await updateSubmission(id, { status: 'rejected' });
      fetchData();
    } catch (error) {
      console.error('Failed to reject submission:', error);
    }
  };

  const resetTaskForm = () => {
    setShowTaskForm(false);
    setEditingId(null);
    setTaskFormData({
      date: '',
      title: '',
      description: '',
      difficulty: 'Easy',
      postedBy: '',
      deadline: '',
      submissions: 0
    });
  };

  const startEditTask = (task: Task) => {
    setEditingId(task.id);
    setTaskFormData(task);
    setShowTaskForm(true);
  };

  const filteredSubmissions = submissions.filter(sub => {
    if (submissionFilter === 'all') return true;
    return sub.status === submissionFilter;
  });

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
      <div className="lg:col-span-8 space-y-6">
        {/* Tasks Management */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Tasks Management</h2>
            <button
              onClick={() => setShowTaskForm(!showTaskForm)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all text-sm"
            >
              <Plus className="w-4 h-4" />
              Create Task
            </button>
          </div>

          {showTaskForm && (
            <div className="mb-6 p-4 bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-md rounded-xl border border-white/60 space-y-3">
              <h3 className="font-semibold text-gray-900 text-sm">{editingId ? 'Edit' : 'Create'} Task</h3>

              <input
                type="text"
                placeholder="Task Title"
                value={taskFormData.title}
                onChange={(e) => setTaskFormData({ ...taskFormData, title: e.target.value })}
                className="w-full px-3 py-2 bg-white/80 border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Description"
                value={taskFormData.description}
                onChange={(e) => setTaskFormData({ ...taskFormData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 bg-white/80 border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={taskFormData.difficulty}
                  onChange={(e) => setTaskFormData({ ...taskFormData, difficulty: e.target.value as any })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <input
                  type="text"
                  placeholder="Posted By"
                  value={taskFormData.postedBy}
                  onChange={(e) => setTaskFormData({ ...taskFormData, postedBy: e.target.value })}
                  className="px-3 py-2 bg-white/80 border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <input
                type="text"
                placeholder="Deadline (e.g., January 15, 2025 11:59 PM)"
                value={taskFormData.deadline}
                onChange={(e) => setTaskFormData({ ...taskFormData, deadline: e.target.value })}
                className="w-full px-3 py-2 bg-white/80 border border-white/60 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex gap-2">
                <button
                  onClick={handleTaskSubmit}
                  className="flex-1 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  onClick={resetTaskForm}
                  className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {tasks.map(task => (
              <div key={task.id} className="bg-white/60 backdrop-blur-md border border-white/60 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{task.title}</h3>
                    <p className="text-sm text-gray-600">{task.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEditTask(task)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="p-2 hover:bg-white/60 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className={`px-2 py-1 rounded ${
                    task.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    task.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {task.difficulty}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 rounded">{task.submissions} submissions</span>
                  <span className="px-2 py-1 bg-gray-100 rounded">{task.deadline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submissions Review */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Submission Reviews</h2>

          <div className="flex gap-2 mb-4">
            {(['all', 'pending', 'approved', 'rejected'] as const).map(status => (
              <button
                key={status}
                onClick={() => setSubmissionFilter(status)}
                className={`px-3 py-1.5 rounded-lg font-semibold text-xs transition-all ${
                  submissionFilter === status
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                    : 'bg-white/60 text-gray-700 hover:bg-white/80'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredSubmissions.length === 0 ? (
              <div className="text-center py-6 text-gray-500 text-sm">
                No {submissionFilter !== 'all' && submissionFilter} submissions found.
              </div>
            ) : (
              filteredSubmissions.map(submission => (
                <div key={submission.id} className="bg-white/60 backdrop-blur-md border border-white/60 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{submission.taskTitle}</h4>
                      <p className="text-xs text-gray-600">Submitted: {new Date(submission.submittedOn).toLocaleDateString()}</p>
                      <p className="text-xs text-gray-600">Team: {submission.teamMembers.length} members</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      submission.status === 'approved' ? 'bg-green-100 text-green-700' :
                      submission.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {submission.status}
                    </span>
                  </div>

                  {submission.score !== undefined && (
                    <p className="text-sm text-gray-700 mb-2">Score: {submission.score}/100</p>
                  )}

                  <a
                    href={submission.fileURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:underline mb-2 inline-block"
                  >
                    View Submission File →
                  </a>

                  {submission.status === 'pending' && (
                    <div className="flex gap-2 mt-2">
                      <input
                        type="number"
                        placeholder="Score (0-100)"
                        id={`score-${submission.id}`}
                        min="0"
                        max="100"
                        className="flex-1 px-2 py-1 bg-white/80 border border-white/60 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById(`score-${submission.id}`) as HTMLInputElement;
                          const score = parseInt(input.value);
                          if (score >= 0 && score <= 100) {
                            handleApproveSubmission(submission.id, score);
                          } else {
                            alert('Please enter a score between 0 and 100');
                          }
                        }}
                        className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-green-600 to-green-700 text-white rounded text-xs font-semibold hover:shadow-lg transition-all"
                      >
                        <CheckCircle className="w-3 h-3" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectSubmission(submission.id)}
                        className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-red-600 to-red-700 text-white rounded text-xs font-semibold hover:shadow-lg transition-all"
                      >
                        <XCircle className="w-3 h-3" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Statistics</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 rounded-xl">
              <span className="text-sm text-gray-700">Total Tasks</span>
              <span className="text-lg font-semibold">{tasks.length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-amber-50/80 to-orange-50/80 rounded-xl">
              <span className="text-sm text-amber-700">Pending</span>
              <span className="text-lg font-semibold text-amber-600">{submissions.filter(s => s.status === 'pending').length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-green-50/80 to-emerald-50/80 rounded-xl">
              <span className="text-sm text-green-700">Approved</span>
              <span className="text-lg font-semibold text-green-600">{submissions.filter(s => s.status === 'approved').length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-xl">
              <span className="text-sm text-blue-700">Avg Score</span>
              <span className="text-lg font-semibold text-blue-600">
                {submissions.filter(s => s.score).length > 0
                  ? Math.round(submissions.filter(s => s.score).reduce((sum, s) => sum + (s.score || 0), 0) / submissions.filter(s => s.score).length)
                  : 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
