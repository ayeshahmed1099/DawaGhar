import React from 'react';
import { useQuery } from 'react-query';
import { api } from '../hooks/useAuth';
import { Package, Truck, CheckCircle, Clock, AlertCircle, Loader2, MapPin } from 'lucide-react';
import { format } from 'date-fns';

const fetchOrders = async () => {
  const response = await api.get('/orders');
  return response.data.data;
};

export default function Orders() {
  const { data: orders, isLoading } = useQuery('orders', fetchOrders);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'out_for_delivery': return <Truck className="h-5 w-5 text-blue-400" />;
      case 'confirmed': return <Package className="h-5 w-5 text-emerald-400" />;
      case 'pending': return <Clock className="h-5 w-5 text-amber-400" />;
      case 'cancelled': return <AlertCircle className="h-5 w-5 text-red-400" />;
      default: return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-500/10 text-green-400 border-green-500/30';
      case 'out_for_delivery': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'confirmed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'pending': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'cancelled': return 'bg-red-500/10 text-red-400 border-red-500/30';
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
          <h1 className="text-2xl font-bold">Order History</h1>
          <p className="text-gray-400">Track your medicine deliveries</p>
        </div>

        {orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className={`card border-l-4 ${
                order.status === 'delivered' ? 'border-l-green-500' :
                order.status === 'out_for_delivery' ? 'border-l-blue-500' :
                order.status === 'pending' ? 'border-l-amber-500' : 'border-l-gray-600'
              }`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {getStatusIcon(order.status)}
                      <div>
                        <p className="font-semibold">Order #{order._id.slice(-8).toUpperCase()}</p>
                        <p className="text-sm text-gray-500">{format(new Date(order.createdAt), 'MMM d, yyyy • h:mm a')}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">Items</p>
                        <div className="space-y-1">
                          {order.items?.map((item, idx) => (
                            <p key={idx} className="text-sm text-gray-300">{item.medicationName} {item.dosage} × {item.quantity}</p>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">Delivery</p>
                        <div className="flex items-start gap-2 text-sm text-gray-400">
                          <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                          <span>{order.deliveryAddress?.street}, {order.deliveryAddress?.city}</span>
                        </div>
                        {order.deliveryDate && (
                          <p className="text-sm text-gray-400 mt-1">Expected: {format(new Date(order.deliveryDate), 'MMM d, yyyy')}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                        {order.status.replace(/_/g, ' ')}
                      </span>
                      {order.trackingId && <span className="text-sm text-gray-500">Tracking: {order.trackingId}</span>}
                    </div>
                  </div>
                  <div className="lg:text-right">
                    <p className="text-2xl font-bold">Rs. {order.totalAmount}</p>
                    <p className="text-sm text-gray-500 mt-1">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</p>
                    <p className={`text-sm mt-1 ${order.paymentStatus === 'paid' ? 'text-green-400' : 'text-amber-400'}`}>
                      {order.paymentStatus === 'paid' ? '✓ Paid' : '⏳ Pending Payment'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No orders yet</h3>
            <p className="text-gray-500">Your orders will appear here once subscriptions are active</p>
          </div>
        )}
      </div>
    </div>
  );
}
