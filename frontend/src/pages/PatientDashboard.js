import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { api } from '../hooks/useAuth';
import StatCard from '../components/StatCard';
import { 
  Pill, Calendar, Truck, Clock, ChevronRight, 
  Upload, Package, HeartPulse, AlertCircle, 
  Activity, Droplets, CheckCircle2, Bell
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const fetchDashboard = async () => {
  const response = await api.get('/patients/me/dashboard');
  return response.data.data;
};

const fetchSubscriptions = async () => {
  const response = await api.get('/subscriptions?status=active&limit=3');
  return response.data.data;
};

const fetchOrders = async () => {
  const response = await api.get('/orders?limit=3');
  return response.data.data;
};

export default function PatientDashboard() {
  const { data: dashboard, isLoading: dashLoading } = useQuery('dashboard', fetchDashboard);
  const { data: subscriptions, isLoading: subLoading } = useQuery('activeSubs', fetchSubscriptions);
  const { data: orders, isLoading: orderLoading } = useQuery('recentOrders', fetchOrders);

  const isLoading = dashLoading || subLoading || orderLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">My Dashboard</h1>
          <p className="text-gray-400 mt-1">Manage your chronic care medicine subscriptions</p>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link to="/prescriptions" className="card-hover flex items-center gap-4 group">
            <div className="bg-blue-500/10 p-3 rounded-xl group-hover:bg-blue-500/20 transition-colors">
              <Upload className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <p className="font-semibold">Upload Rx</p>
              <p className="text-sm text-gray-500">New prescription</p>
            </div>
          </Link>
          <Link to="/subscriptions" className="card-hover flex items-center gap-4 group">
            <div className="bg-emerald-500/10 p-3 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
              <Calendar className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <p className="font-semibold">Subscriptions</p>
              <p className="text-sm text-gray-500">{dashboard?.activeSubscriptions || 0} active</p>
            </div>
          </Link>
          <Link to="/orders" className="card-hover flex items-center gap-4 group">
            <div className="bg-orange-500/10 p-3 rounded-xl group-hover:bg-orange-500/20 transition-colors">
              <Package className="h-6 w-6 text-orange-400" />
            </div>
            <div>
              <p className="font-semibold">Orders</p>
              <p className="text-sm text-gray-500">{dashboard?.totalOrders || 0} total</p>
            </div>
          </Link>
          <div className="card-hover flex items-center gap-4">
            <div className="bg-purple-500/10 p-3 rounded-xl">
              <HeartPulse className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <p className="font-semibold">Health</p>
              <p className="text-sm text-gray-500">{dashboard?.healthStatus || 'Good'}</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Active Subscriptions" value={dashboard?.activeSubscriptions || 0} icon={Pill} change="+2 this month" changeType="positive" />
          <StatCard title="Total Orders" value={dashboard?.totalOrders || 0} icon={Truck} />
          <StatCard title="Next Delivery" value={dashboard?.upcomingDelivery ? format(new Date(dashboard.upcomingDelivery.nextDeliveryDate), 'MMM d') : 'None'} icon={Clock} />
          <StatCard title="Adherence Score" value="92%" icon={Activity} change="+5%" changeType="positive" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Subscriptions */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold">Active Subscriptions</h2>
                <p className="text-sm text-gray-500">Your recurring medicine deliveries</p>
              </div>
              <Link to="/subscriptions" className="btn-ghost text-sm flex items-center gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {subscriptions && subscriptions.length > 0 ? (
              <div className="space-y-4">
                {subscriptions.map((sub) => (
                  <div key={sub._id} className="border border-gray-700 rounded-xl p-5 hover:border-emerald-500/50 hover:bg-gray-750 transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="badge-success">{sub.status}</span>
                          <span className="text-xs text-gray-500">{sub.frequency}</span>
                        </div>
                        <p className="font-semibold text-lg">{sub.medications.map(m => m.name).join(', ')}</p>
                        <p className="text-sm text-gray-500 mt-1">{sub.pharmacy?.name} • {sub.pharmacy?.address?.city}</p>
                        <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
                          <div className="flex items-center gap-1.5">
                            <Truck className="h-4 w-4 text-gray-500" />
                            Next: {format(new Date(sub.nextDeliveryDate), 'MMM d, yyyy')}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Droplets className="h-4 w-4 text-gray-500" />
                            {sub.medications.length} medications
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">Rs. {sub.totalAmount}</p>
                        <p className="text-xs text-gray-500">/ {sub.frequency}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="h-8 w-8 text-gray-500" />
                </div>
                <p className="text-gray-500 font-medium">No active subscriptions</p>
                <Link to="/prescriptions" className="text-emerald-400 text-sm font-medium mt-2 inline-block hover:underline">
                  Upload a prescription to start
                </Link>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Delivery */}
            <div className="card bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Truck className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-semibold">Upcoming Delivery</h3>
              </div>
              {dashboard?.upcomingDelivery ? (
                <div>
                  <p className="text-2xl font-bold">{format(new Date(dashboard.upcomingDelivery.nextDeliveryDate), 'MMM d')}</p>
                  <p className="text-emerald-100 text-sm mt-1">{dashboard.upcomingDelivery.medications?.map(m => m.name).join(', ')}</p>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <div className="flex items-center gap-2 text-sm text-emerald-100">
                      <CheckCircle2 className="h-4 w-4" />
                      Order confirmed by pharmacy
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-emerald-100">No upcoming deliveries</p>
              )}
            </div>

            {/* Recent Orders */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Recent Orders</h3>
                <Link to="/orders" className="text-emerald-400 text-xs font-medium">View All</Link>
              </div>
              {orders && orders.length > 0 ? (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div key={order._id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          order.status === 'delivered' ? 'bg-green-500' :
                          order.status === 'out_for_delivery' ? 'bg-blue-500' : 'bg-yellow-500'
                        }`} />
                        <div>
                          <p className="text-sm font-medium">#{order._id.slice(-6)}</p>
                          <p className="text-xs text-gray-500">{format(new Date(order.createdAt), 'MMM d')}</p>
                        </div>
                      </div>
                      <p className="text-sm font-semibold">Rs. {order.totalAmount}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">No orders yet</p>
              )}
            </div>

            {/* Health Tip */}
            <div className="card bg-amber-500/10 border-amber-500/20">
              <div className="flex items-start gap-3">
                <div className="bg-amber-500/20 p-2 rounded-lg">
                  <Bell className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-amber-400 text-sm">Health Tip</h4>
                  <p className="text-amber-300/80 text-xs mt-1 leading-relaxed">
                    Take your blood pressure medication at the same time daily for best results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
