import React, { useState } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';
import { CertificateRequest } from '../types';

interface ApprovalModalProps {
  request: CertificateRequest;
  userRole: 'TUTOR' | 'HOD' | 'ADMIN';
  onClose: () => void;
  onApprove: (comments: string) => void;
  onReject: (comments: string) => void;
}

const ApprovalModal: React.FC<ApprovalModalProps> = ({ 
  request, 
  userRole, 
  onClose, 
  onApprove, 
  onReject 
}) => {
  const [comments, setComments] = useState('');
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (selectedAction: 'approve' | 'reject') => {
    setLoading(true);
    if (selectedAction === 'approve') {
      await onApprove(comments);
    } else {
      await onReject(comments);
    }
    setLoading(false);
  };

  const getActionColor = (actionType: 'approve' | 'reject') => {
    return actionType === 'approve' 
      ? 'bg-green-600 hover:bg-green-700 text-white' 
      : 'bg-red-600 hover:bg-red-700 text-white';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {userRole} Review - Certificate Request
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Student Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Student Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <p><strong>Name:</strong> {request.student_name}</p>
              <p><strong>Roll Number:</strong> {request.roll_number}</p>
              <p><strong>Email:</strong> {request.student_email}</p>
              <p><strong>Department:</strong> {request.student_department}</p>
            </div>
          </div>

          {/* Request Details */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Request Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm mb-3">
              <p><strong>Purpose:</strong> {request.purpose}</p>
              <p><strong>Semester:</strong> {request.semester}</p>
              <p><strong>CGPA:</strong> {request.cgpa}</p>
              <p><strong>Requested on:</strong> {new Date(request.created_at).toLocaleDateString()}</p>
            </div>
            {request.reason && (
              <p className="text-sm"><strong>Additional Details:</strong> {request.reason}</p>
            )}
          </div>

          {/* Previous Approvals */}
          {(request.tutor_comments || request.hod_comments) && (
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Previous Reviews</h3>
              {request.tutor_comments && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-800">
                    <strong>Tutor Comments:</strong> {request.tutor_comments}
                  </p>
                </div>
              )}
              {request.hod_comments && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <p className="text-sm text-purple-800">
                    <strong>HOD Comments:</strong> {request.hod_comments}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Comments Section */}
          <div>
            <label htmlFor="comments" className="block text-sm font-medium text-gray-700 mb-2">
              Comments {action === 'reject' && <span className="text-red-500">*</span>}
            </label>
            <textarea
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder={
                action === 'approve' 
                  ? "Optional: Add any comments or instructions..." 
                  : action === 'reject' 
                    ? "Please provide a reason for rejection..." 
                    : "Add your comments here..."
              }
              required={action === 'reject'}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setAction('reject');
                handleSubmit('reject');
              }}
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && action === 'reject' ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              ) : (
                <>
                  <XCircle className="w-4 h-4" />
                  Reject
                </>
              )}
            </button>
            <button
              onClick={() => {
                setAction('approve');
                handleSubmit('approve');
              }}
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && action === 'approve' ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Approve
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalModal;