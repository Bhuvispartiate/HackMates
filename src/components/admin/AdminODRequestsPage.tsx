import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, User } from 'lucide-react';
import { getODRequests, approveODRequest, rejectODRequest, ODRequest } from '../../services/odRequestsService';
import { getUserById } from '../../services/usersService';
import { useAuth } from '../../contexts/AuthContext';

export function AdminODRequestsPage() {
  const [requests, setRequests] = useState<ODRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const { currentUser } = useAuth();
  const [userNames, setUserNames] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await getODRequests();
      setRequests(data);

      // Fetch user names
      const names: { [key: string]: string } = {};
      for (const req of data) {
        if (!names[req.userId]) {
          const user = await getUserById(req.userId);
          names[req.userId] = user?.name || 'Unknown User';
        }
      }
      setUserNames(names);
    } catch (error) {
      console.error('Failed to fetch OD requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId: string) => {
    if (!currentUser) return;
    try {
      await approveODRequest(requestId, currentUser.email || 'Admin');
      fetchRequests();
    } catch (error) {
      console.error('Failed to approve request:', error);
    }
  };

  const handleReject = async () => {
    if (!selectedRequest || !rejectionReason.trim()) return;
    try {
      await rejectODRequest(selectedRequest, currentUser?.email || 'Admin', rejectionReason);
      setShowRejectModal(false);
      setSelectedRequest(null);
      setRejectionReason('');
      fetchRequests();
    } catch (error) {
      console.error('Failed to reject request:', error);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true;
    return req.status === filter;
  });

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    approved: requests.filter(r => r.status === 'approved').length,
    rejected: requests.filter(r => r.status === 'rejected').length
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
          <h1 className="text-2xl font-bold text-gray-900 mb-6">OD Requests Management</h1>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-6">
            {(['all', 'pending', 'approved', 'rejected'] as const).map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                  filter === status
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                    : 'bg-white/60 text-gray-700 hover:bg-white/80'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {/* Requests Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRequests.length === 0 ? (
              <div className="col-span-2 text-center py-8 text-gray-500">
                No {filter !== 'all' && filter} requests found.
              </div>
            ) : (
              filteredRequests.map(request => (
                <div key={request.id} className="bg-white/60 backdrop-blur-md border border-white/60 rounded-xl p-4 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="font-semibold text-gray-900">{userNames[request.userId]}</span>
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900">{request.eventName}</h3>
                    </div>
                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                      request.status === 'approved' ? 'bg-green-100 text-green-700' :
                      request.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {request.status}
                    </span>
                  </div>

                  <div className="space-y-1 text-sm text-gray-600 mb-3">
                    <p>Event Date: {request.eventDate}</p>
                    <p>Submitted: {new Date(request.submittedOn).toLocaleDateString()}</p>
                    {request.approvedBy && (
                      <p className="text-green-700">Approved by: {request.approvedBy}</p>
                    )}
                    {request.rejectionReason && (
                      <p className="text-red-700">Reason: {request.rejectionReason}</p>
                    )}
                  </div>

                  {request.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => {
                          setSelectedRequest(request.id);
                          setShowRejectModal(true);
                        }}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                      >
                        <XCircle className="w-4 h-4" />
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
        {/* Statistics */}
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Statistics</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 rounded-xl">
              <span className="text-sm text-gray-700">Total Requests</span>
              <span className="text-lg font-semibold text-gray-900">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-amber-50/80 to-orange-50/80 rounded-xl">
              <span className="text-sm text-amber-700">Pending</span>
              <span className="text-lg font-semibold text-amber-600">{stats.pending}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-green-50/80 to-emerald-50/80 rounded-xl">
              <span className="text-sm text-green-700">Approved</span>
              <span className="text-lg font-semibold text-green-600">{stats.approved}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-red-50/80 to-rose-50/80 rounded-xl">
              <span className="text-sm text-red-700">Rejected</span>
              <span className="text-lg font-semibold text-red-600">{stats.rejected}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rejection Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reject OD Request</h3>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
              rows={4}
            />
            <div className="flex gap-2">
              <button
                onClick={handleReject}
                disabled={!rejectionReason.trim()}
                className="flex-1 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                Confirm Reject
              </button>
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedRequest(null);
                  setRejectionReason('');
                }}
                className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
