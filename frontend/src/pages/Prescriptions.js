import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { api } from '../hooks/useAuth';
import { Upload, FileText, CheckCircle, Clock, X, Eye, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const fetchPrescriptions = async () => {
  const response = await api.get('/prescriptions');
  return response.data.data;
};

export default function Prescriptions() {
  const [uploadModal, setUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploadData, setUploadData] = useState({
    doctorName: '', hospital: '', prescriptionDate: '', notes: ''
  });

  const queryClient = useQueryClient();
  const { data: prescriptions, isLoading } = useQuery('prescriptions', fetchPrescriptions);

  const uploadMutation = useMutation(
    async (formData) => {
      const response = await api.post('/prescriptions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('prescriptions');
        setUploadModal(false);
        setSelectedFile(null);
        setPreviewUrl(null);
        toast.success('Prescription uploaded successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Upload failed');
      }
    }
  );

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error('Please select a file');
      return;
    }
    const formData = new FormData();
    formData.append('prescription', selectedFile);
    formData.append('doctorName', uploadData.doctorName);
    formData.append('hospital', uploadData.hospital);
    formData.append('prescriptionDate', uploadData.prescriptionDate);
    formData.append('notes', uploadData.notes);
    uploadMutation.mutate(formData);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'active': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'expired': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-700 text-gray-400 border-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">My Prescriptions</h1>
            <p className="text-gray-400">Upload and manage your prescriptions</p>
          </div>
          <button onClick={() => setUploadModal(true)} className="btn-primary flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Prescription
          </button>
        </div>

        {/* Upload Modal */}
        {uploadModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-gray-700">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Upload Prescription</h2>
                  <button onClick={() => setUploadModal(false)} className="text-gray-400 hover:text-white">
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <form onSubmit={handleUpload} className="space-y-4">
                  <div className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center hover:border-emerald-500 transition-colors">
                    {previewUrl ? (
                      <div className="relative">
                        <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
                        <button type="button" onClick={() => { setSelectedFile(null); setPreviewUrl(null); }}
                          className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer block">
                        <Upload className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-300 font-medium">Click to upload prescription</p>
                        <p className="text-sm text-gray-500 mt-1">JPG, PNG, PDF up to 10MB</p>
                        <input type="file" accept="image/*,.pdf" onChange={handleFileSelect} className="hidden" />
                      </label>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Doctor Name</label>
                    <input type="text" value={uploadData.doctorName} onChange={(e) => setUploadData({...uploadData, doctorName: e.target.value})}
                      className="input-field" placeholder="Dr. Muhammad Ali" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Hospital/Clinic</label>
                    <input type="text" value={uploadData.hospital} onChange={(e) => setUploadData({...uploadData, hospital: e.target.value})}
                      className="input-field" placeholder="Aga Khan Hospital" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Prescription Date</label>
                    <input type="date" value={uploadData.prescriptionDate} onChange={(e) => setUploadData({...uploadData, prescriptionDate: e.target.value})}
                      className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Notes</label>
                    <textarea value={uploadData.notes} onChange={(e) => setUploadData({...uploadData, notes: e.target.value})}
                      className="input-field" rows={3} placeholder="Any additional information..." />
                  </div>
                  <button type="submit" disabled={uploadMutation.isLoading || !selectedFile}
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50">
                    {uploadMutation.isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Upload className="h-5 w-5" /> Upload Prescription</>}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Prescriptions List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
          </div>
        ) : prescriptions && prescriptions.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prescriptions.map((prescription) => (
              <div key={prescription._id} className="card hover:border-gray-600 transition-all">
                <div className="relative">
                  <img src={prescription.imageUrl} alt="Prescription" className="w-full h-48 object-cover rounded-lg mb-4" />
                  <span className={`absolute top-2 right-2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(prescription.status)}`}>
                    {prescription.status === 'verified' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                    {prescription.status}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">{prescription.doctorName || 'Unknown Doctor'}</p>
                  <p className="text-sm text-gray-500">{prescription.hospital || 'Unknown Hospital'}</p>
                  <p className="text-sm text-gray-500">
                    {prescription.prescriptionDate ? format(new Date(prescription.prescriptionDate), 'MMM d, yyyy') : format(new Date(prescription.createdAt), 'MMM d, yyyy')}
                  </p>
                  {prescription.medications && prescription.medications.length > 0 && (
                    <div className="pt-2 border-t border-gray-700">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">Medications</p>
                      <div className="flex flex-wrap gap-1">
                        {prescription.medications.map((med, idx) => (
                          <span key={idx} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">{med.name} {med.dosage}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {prescription.status === 'verified' && (
                    <button className="w-full mt-3 bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-500 transition-colors text-sm font-medium">
                      Create Subscription
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <FileText className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No prescriptions yet</h3>
            <p className="text-gray-500 mb-6">Upload your first prescription to get started</p>
            <button onClick={() => setUploadModal(true)} className="btn-primary">Upload Prescription</button>
          </div>
        )}
      </div>
    </div>
  );
}
