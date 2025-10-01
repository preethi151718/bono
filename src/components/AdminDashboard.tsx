import React, { useState, useEffect } from 'react';
import { User, CertificateRequest } from '../types';
import { Shield, CheckCircle, XCircle, LogOut, MessageCircle } from 'lucide-react';
import ApprovalModal from './ApprovalModal';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [requests, setRequests] = useState<CertificateRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<CertificateRequest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/certificate-requests/admin');
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (requestId: number, action: 'approve' | 'reject', comments: string) => {
    try {
      const response = await fetch(`http://localhost:3001/api/certificate-requests/${requestId}/admin-action`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          comments,
          admin_id: user.id
        }),
      });

      if (response.ok) {
        fetchRequests();
        setSelectedRequest(null);
      }
    } catch (error) {
      console.error('Error processing approval:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">{user.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Final Certificate Approvals</h2>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading requests...</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
              <p className="text-gray-600">All certificate requests have been processed.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="bg-white rounded-lg shadow-sm border p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{request.student_name}</h3>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                          {request.roll_number}
                        </span>
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">
                          {request.student_department}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{request.student_email}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600"><strong>Purpose:</strong> {request.purpose}</p>
                          <p className="text-sm text-gray-600"><strong>Semester:</strong> {request.semester}</p>
                          <p className="text-sm text-gray-600"><strong>CGPA:</strong> {request.cgpa}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600"><strong>Requested on:</strong> {new Date(request.created_at).toLocaleDateString()}</p>
                          <p className="text-sm text-gray-600"><strong>Tutor Approved:</strong> {new Date(request.tutor_approved_at!).toLocaleDateString()}</p>
                          <p className="text-sm text-gray-600"><strong>HOD Approved:</strong> {new Date(request.hod_approved_at!).toLocaleDateString()}</p>
                          {request.reason && (
                            <p className="text-sm text-gray-600 mt-2"><strong>Additional Details:</strong> {request.reason}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {request.tutor_comments && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                            <p className="text-sm text-green-800"><strong>Tutor Comments:</strong> {request.tutor_comments}</p>
                          </div>
                        )}
                        {request.hod_comments && (
                          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                            <p className="text-sm text-purple-800"><strong>HOD Comments:</strong> {request.hod_comments}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => setSelectedRequest(request)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Final Review
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedRequest && (
        <ApprovalModal
          request={selectedRequest}
          userRole="ADMIN"
          onClose={() => setSelectedRequest(null)}
          onApprove={(comments) => handleApproval(selectedRequest.id, 'approve', comments)}
          onReject={(comments) => handleApproval(selectedRequest.id, 'reject', comments)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;