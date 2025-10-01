import React, { useState, useEffect } from 'react';
import { User, CertificateRequest } from '../types';
import { FileText, Plus, Clock, CheckCircle, XCircle, LogOut, Download, Eye } from 'lucide-react';
import CertificateRequestForm from './CertificateRequestForm';
import CertificateView from './CertificateView';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, onLogout }) => {
  const [requests, setRequests] = useState<CertificateRequest[]>([]);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [showCertificate, setShowCertificate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, [user.id]);

  const fetchRequests = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/certificate-requests/student/${user.id}`);
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING_TUTOR':
        return 'bg-yellow-100 text-yellow-800';
      case 'PENDING_HOD':
        return 'bg-blue-100 text-blue-800';
      case 'PENDING_ADMIN':
        return 'bg-purple-100 text-purple-800';
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4" />;
      case 'REJECTED':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getProgressSteps = (request: CertificateRequest) => {
    const steps = [
      { name: 'Tutor Review', completed: request.tutor_approval, current: request.status === 'PENDING_TUTOR' },
      { name: 'HOD Review', completed: request.hod_approval, current: request.status === 'PENDING_HOD' },
      { name: 'Admin Review', completed: request.admin_approval, current: request.status === 'PENDING_ADMIN' },
      { name: 'Approved', completed: request.status === 'APPROVED', current: false }
    ];

    if (request.status === 'REJECTED') {
      return steps.map(step => ({ ...step, current: false }));
    }

    return steps;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Student Dashboard</h1>
                <p className="text-sm text-gray-600">{user.name} - {user.department}</p>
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
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Certificate Requests</h2>
            <button
              onClick={() => setShowRequestForm(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
            >
              <Plus className="w-4 h-4" />
              New Request
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading requests...</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No requests yet</h3>
              <p className="text-gray-600 mb-4">Create your first certificate request to get started.</p>
              <button
                onClick={() => setShowRequestForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Request
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {requests.map((request) => (
                <div key={request.id} className="bg-white rounded-lg shadow-sm border p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{request.purpose}</h3>
                      <p className="text-gray-600">Requested on {new Date(request.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                        {request.status.replace('PENDING_', '').replace('_', ' ')}
                      </span>
                      {request.status === 'APPROVED' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setShowCertificate(request.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </button>
                          <button className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm">
                            <Download className="w-4 h-4" />
                            Download
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {request.status !== 'REJECTED' && (
                    <div className="mb-4">
                      <div className="flex items-center">
                        {getProgressSteps(request).map((step, index) => (
                          <React.Fragment key={step.name}>
                            <div className="flex items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                                step.completed 
                                  ? 'bg-green-100 text-green-700' 
                                  : step.current 
                                    ? 'bg-blue-100 text-blue-700' 
                                    : 'bg-gray-100 text-gray-500'
                              }`}>
                                {step.completed ? '✓' : index + 1}
                              </div>
                              <span className={`ml-2 text-sm ${
                                step.completed ? 'text-green-700' : step.current ? 'text-blue-700' : 'text-gray-500'
                              }`}>
                                {step.name}
                              </span>
                            </div>
                            {index < getProgressSteps(request).length - 1 && (
                              <div className={`flex-1 h-0.5 mx-4 ${
                                getProgressSteps(request)[index + 1].completed ? 'bg-green-300' : 'bg-gray-200'
                              }`} />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-sm text-gray-600">
                    <p><strong>Semester:</strong> {request.semester}</p>
                    <p><strong>CGPA:</strong> {request.cgpa}</p>
                    {request.reason && <p><strong>Reason:</strong> {request.reason}</p>}
                    {request.certificate_number && (
                      <p><strong>Certificate Number:</strong> {request.certificate_number}</p>
                    )}
                  </div>

                  {(request.tutor_comments || request.hod_comments || request.admin_comments) && (
                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-medium text-gray-900 mb-2">Comments</h4>
                      {request.tutor_comments && (
                        <p className="text-sm text-gray-600 mb-1"><strong>Tutor:</strong> {request.tutor_comments}</p>
                      )}
                      {request.hod_comments && (
                        <p className="text-sm text-gray-600 mb-1"><strong>HOD:</strong> {request.hod_comments}</p>
                      )}
                      {request.admin_comments && (
                        <p className="text-sm text-gray-600"><strong>Admin:</strong> {request.admin_comments}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showRequestForm && (
        <CertificateRequestForm
          user={user}
          onClose={() => setShowRequestForm(false)}
          onSubmit={() => {
            setShowRequestForm(false);
            fetchRequests();
          }}
        />
      )}

      {showCertificate && (
        <CertificateView
          requestId={showCertificate}
          onClose={() => setShowCertificate(null)}
        />
      )}
    </div>
  );
};

export default StudentDashboard;