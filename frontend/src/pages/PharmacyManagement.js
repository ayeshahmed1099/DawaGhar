import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { api } from '../hooks/useAuth';
import { Store, Plus, CheckCircle, XCircle, MapPin, Phone, Star, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const fetchPharmacies = async () => {
  const response = await api.get('/pharmacies?limit=100');
  return response.data.data;
};

export default function PharmacyManagement() {
  const [addModal, setAddModal] = useState(false);
  const [newPharmacy, setNewPharmacy] = useState({
    name: '', licenseNumber: '', phone: '', email: '',
    address: { street: '', city: '', province: '', postalCode: '' },
    deliveryRadius: 5, commissionRate: 10
  });

  const queryClient = useQueryClient();
  const { data: pharmacies, isLoading } = useQuery('pharmacies', fetchPharmacies);

  const addMutation = useMutation(
    async (data) => { const response = await api.post('/pharmacies', data); return response.data; },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('pharmacies');
        setAddModal(false);
        setNewPharmacy({ name: '', licenseNumber: '', phone: '', email: '', address: { street: '', city: '', province: '', postalCode: '' }, deliveryRadius: 5, commissionRate: 10 });
        toast.success('Pharmacy added successfully');
      },
      onError: (error) => { toast.error(error.response?.data?.message || 'Failed to add pharmacy'); }
    }
  );

  const verifyMutation = useMutation(
    async (id) => { const response = await api.put(`/pharmacies/${id}/verify`); return response.data; },
    {
      onSuccess: () => { queryClient.invalidateQueries('pharmacies'); toast.success('Pharmacy verified'); }
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    addMutation.mutate(newPharmacy);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Pharmacy Management</h1>
            <p className="text-gray-400">Manage partner pharmacies and their performance</p>
          </div>
          <button onClick={() => setAddModal(true)} className="btn-primary flex items-center gap-2">
            <Plus className="h-5 w-5" /> Add Pharmacy
          </button>
        </div>

        {/* Add Pharmacy Modal */}
        {addModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-gray-700">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-6">Add New Pharmacy</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Pharmacy Name</label>
                    <input type="text" value={newPharmacy.name} onChange={(e) => setNewPharmacy({...newPharmacy, name: e.target.value})}
                      className="input-field" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">License Number</label>
                      <input type="text" value={newPharmacy.licenseNumber} onChange={(e) => setNewPharmacy({...newPharmacy, licenseNumber: e.target.value})}
                        className="input-field" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Phone</label>
                      <input type="tel" value={newPharmacy.phone} onChange={(e) => setNewPharmacy({...newPharmacy, phone: e.target.value})}
                        className="input-field" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                    <input type="email" value={newPharmacy.email} onChange={(e) => setNewPharmacy({...newPharmacy, email: e.target.value})}
                      className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">City</label>
                      <input type="text" value={newPharmacy.address.city} onChange={(e) => setNewPharmacy({...newPharmacy, address: {...newPharmacy.address, city: e.target.value}})}
                        className="input-field" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Province</label>
                      <select value={newPharmacy.address.province} onChange={(e) => setNewPharmacy({...newPharmacy, address: {...newPharmacy.address, province: e.target.value}})}
                        className="input-field" required>
                        <option value="">Select</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Sindh">Sindh</option>
                        <option value="KPK">KPK</option>
                        <option value="Balochistan">Balochistan</option>
                        <option value="Islamabad">Islamabad</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Delivery Radius (km)</label>
                      <input type="number" value={newPharmacy.deliveryRadius} onChange={(e) => setNewPharmacy({...newPharmacy, deliveryRadius: parseInt(e.target.value)})}
                        className="input-field" min={1} max={50} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Commission (%)</label>
                      <input type="number" value={newPharmacy.commissionRate} onChange={(e) => setNewPharmacy({...newPharmacy, commissionRate: parseInt(e.target.value)})}
                        className="input-field" min={1} max={50} />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button type="button" onClick={() => setAddModal(false)} className="flex-1 bg-gray-700 text-gray-300 py-3 rounded-xl hover:bg-gray-600 transition-colors">
                      Cancel
                    </button>
                    <button type="submit" disabled={addMutation.isLoading} className="flex-1 btn-primary">
                      {addMutation.isLoading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : 'Add Pharmacy'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Pharmacies List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pharmacies && pharmacies.map((pharmacy) => (
            <div key={pharmacy._id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-emerald-500/10 p-3 rounded-xl">
                  <Store className="h-6 w-6 text-emerald-400" />
                </div>
                <div className="flex items-center gap-2">
                  {pharmacy.isVerified ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle className="h-3 w-3" /> Verified
                    </span>
                  ) : (
                    <button onClick={() => verifyMutation.mutate(pharmacy._id)} disabled={verifyMutation.isLoading}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-colors">
                      <XCircle className="h-3 w-3" /> Verify
                    </button>
                  )}
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-1">{pharmacy.name}</h3>
              <p className="text-sm text-gray-500 mb-3">License: {pharmacy.licenseNumber}</p>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-gray-500" /> {pharmacy.phone}</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gray-500" /> {pharmacy.address?.city}, {pharmacy.address?.province}</div>
                <div className="flex items-center gap-2"><Star className="h-4 w-4 text-gray-500" /> {pharmacy.rating || '0.0'} rating • {pharmacy.totalOrders || 0} orders</div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-700 flex items-center justify-between text-sm">
                <span className="text-gray-500">Delivery: {pharmacy.deliveryRadius}km radius</span>
                <span className="text-emerald-400 font-medium">{pharmacy.commissionRate}% commission</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
