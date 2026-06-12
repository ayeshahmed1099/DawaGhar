import React from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { api } from '../hooks/useAuth';
import { Calendar, Pause, Play, XCircle, Pill, Truck, Clock, ChevronRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const fetchSubscriptions = async () => {
  const response = await api.get('/subscriptions');
  return response.data.data;
};

export default function Subscriptions() {
  const queryClient = useQueryClient();
  const { data: subscriptions, isLoading } = useQuery('subscriptions', fetchSubscriptions);

  const pauseMutation = useMutation((id) => api.put(`/subscriptions/${id}/pause`), {
    onSuccess: () => { queryClient.invalidateQueries('subscriptions'); toast.success('Subscription paused'); }
  });
  const resumeMutation = useMutation((id) => api.put(`/subscriptions/${id}/resume`), {
    onSuccess: () => { queryClient.invalidateQueries('subscriptions'); toast.success('Subscription resumed'); }
  });
  const cancelMutation = useMutation((id) => api.put(`/subscriptions/${id}/cancel`), {
    onSuccess: () => { queryClient.invalidateQueries('subscriptions'); toast.success('Subscription cancelled'); }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'paused': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'expired': return 'bg-gray-700 text-gray-400 border-gray-600';
      default: return 'bg-gray-700 text-gray-400 border-gray-600';
    }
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
        <div className="mb-8">
          <h1 className="text-2xl font-bold">My Subscriptions</h1>
          <p className="text-gray-400">Manage your recurring medicine deliveries</p>
        </div>

        {subscriptions && subscriptions.length > 0 ? (
          <div className="space-y-6">
            {subscriptions.map((sub) => (
              <div key={sub._id} className="card">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(sub.status)}`}>
                        {sub.status === 'active' ? <Pill className="h-4 w-4" /> : 
                         sub.status === 'paused' ? <Pause className="h-4 w-4" /> : 
                         <XCircle className="h-4 w-4" />}
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                      </span>
                      <span className="text-sm text-gray-500">{sub.frequency.charAt(0).toUpperCase() + sub.frequency.slice(1)} delivery</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{sub.medications.map(m => m.name).join(', ')}</h3>
                    <div className="grid sm:grid-cols-3 gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-gray-500" />
                        {sub.pharmacy?.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        Next: {format(new Date(sub.nextDeliveryDate), 'MMM d, yyyy')}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        Rs. {sub.totalAmount} / {sub.frequency}
                      </div>
                    </div>
                    {sub.deliveryAddress && (
                      <p className="text-sm text-gray-500 mt-3">Deliver to: {sub.deliveryAddress.street}, {sub.deliveryAddress.city}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 lg:flex-col lg:items-stretch">
                    {sub.status === 'active' && (
                      <>
                        <button onClick={() => pauseMutation.mutate(sub._id)} disabled={pauseMutation.isLoading}
                          className="bg-gray-700 text-gray-300 hover:bg-gray-600 text-sm py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1">
                          <Pause className="h-4 w-4" /> Pause
                        </button>
                        <button onClick={() => cancelMutation.mutate(sub._id)} disabled={cancelMutation.isLoading}
                          className="text-red-400 hover:text-red-300 text-sm py-2 px-4 rounded-lg hover:bg-red-500/10 transition-colors">
                          Cancel
                        </button>
                      </>
                    )}
                    {sub.status === 'paused' && (
                      <button onClick={() => resumeMutation.mutate(sub._id)} disabled={resumeMutation.isLoading}
                        className="btn-primary text-sm py-2 flex items-center justify-center gap-1">
                        <Play className="h-4 w-4" /> Resume
                      </button>
                    )}
                    {sub.status === 'cancelled' && (
                      <span className="text-sm text-gray-500 py-2">Cancelled on {format(new Date(sub.updatedAt), 'MMM d, yyyy')}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No subscriptions yet</h3>
            <p className="text-gray-500 mb-6">Create a subscription from a verified prescription</p>
            <a href="/prescriptions" className="btn-primary">View Prescriptions</a>
          </div>
        )}
      </div>
    </div>
  );
}
