import React, { useState, useEffect } from 'react';
import { X, Download, FileText } from 'lucide-react';

interface CertificateData {
  id: number;
  student_name: string;
  roll_number: string;
  student_department: string;
  year_of_study: number;
  purpose: string;
  semester: string;
  cgpa: number;
  certificate_number: string;
  admin_approved_at: string;
}

interface CertificateViewProps {
  requestId: number;
  onClose: () => void;
}

const CertificateView: React.FC<CertificateViewProps> = ({ requestId, onClose }) => {
  const [certificate, setCertificate] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificate();
  }, [requestId]);

  const fetchCertificate = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/certificate/${requestId}`);
      if (response.ok) {
        const data = await response.json();
        setCertificate(data);
      }
    } catch (error) {
      console.error('Error fetching certificate:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCertificate = () => {
    // Create a more detailed certificate content
    const certificateContent = `
      BONAFIDE CERTIFICATE
      
      Certificate No: ${certificate?.certificate_number}
      Date: ${new Date(certificate?.admin_approved_at || '').toLocaleDateString()}
      
      This is to certify that ${certificate?.student_name} with Roll Number ${certificate?.roll_number} 
      is a bonafide student of ${certificate?.student_department} Department, currently pursuing 
      ${certificate?.year_of_study}${getOrdinalSuffix(certificate?.year_of_study || 0)} year of study.
      
      The student is currently in ${certificate?.semester} semester with a CGPA of ${certificate?.cgpa}.
      
      This certificate is issued for the purpose of ${certificate?.purpose}.
      
      
      Authorized Signature
      Academic Office
      College Name
    `;
    
    const blob = new Blob([certificateContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bonafide_Certificate_${certificate?.roll_number}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getOrdinalSuffix = (num: number): string => {
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const v = num % 100;
    return suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0];
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading certificate...</p>
        </div>
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg p-8 text-center">
          <p className="text-red-600">Certificate not found or not accessible.</p>
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Bonafide Certificate</h2>
          <div className="flex gap-2">
            <button
              onClick={downloadCertificate}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-8">
          {/* Certificate Content */}
          <div className="bg-white border-2 border-gray-300 p-8 rounded-lg shadow-inner">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">BONAFIDE CERTIFICATE</h1>
              <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            </div>

            <div className="mb-6 text-right">
              <p className="text-sm text-gray-600">Certificate No: <strong>{certificate.certificate_number}</strong></p>
              <p className="text-sm text-gray-600">Date: <strong>{new Date(certificate.admin_approved_at).toLocaleDateString()}</strong></p>
            </div>

            <div className="space-y-6 text-gray-800 leading-relaxed">
              <p className="text-lg">This is to certify that</p>
              
              <div className="text-center py-4">
                <p className="text-2xl font-bold text-blue-600 mb-2">{certificate.student_name}</p>
                <p className="text-lg">Roll Number: <strong>{certificate.roll_number}</strong></p>
              </div>

              <p className="text-lg">
                is a bonafide student of <strong>{certificate.student_department} Department</strong>, 
                currently pursuing <strong>{certificate.year_of_study}{getOrdinalSuffix(certificate.year_of_study)} year</strong> of study 
                in our institution.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 p-4 bg-gray-50 rounded-lg">
                <p><strong>Current Semester:</strong> {certificate.semester}</p>
                <p><strong>CGPA:</strong> {certificate.cgpa}</p>
                <p className="md:col-span-2"><strong>Purpose:</strong> {certificate.purpose}</p>
              </div>

              <p className="text-lg">
                This certificate is issued upon request for the above-mentioned purpose.
              </p>

              <div className="mt-12 pt-8">
                <div className="flex justify-between items-end">
                  <div className="text-center">
                    <div className="w-32 border-b border-gray-400 mb-2"></div>
                    <p className="text-sm text-gray-600">Student Signature</p>
                  </div>
                  <div className="text-center">
                    <div className="w-32 border-b border-gray-400 mb-2"></div>
                    <p className="text-sm text-gray-600">Authorized Signature</p>
                    <p className="text-xs text-gray-500 mt-1">Academic Office</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 border-4 border-blue-600 rounded-full">
                <span className="text-xs font-bold text-blue-600">OFFICIAL<br/>SEAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateView;