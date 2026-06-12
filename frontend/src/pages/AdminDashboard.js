import React from 'react';
import { useQuery } from 'react-query';
import { api } from '../hooks/useAuth';
import StatCard from '../components/StatCard';
import { 
  Users, Store, Pill, TrendingUp, DollarSign, Package, 
  AlertCircle, Clock, CheckCircle, ChevronRight, Loader2,
  BarChart3, Activity, ShoppingCart, CreditCard
} from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const fetchStats = async () => {
  const response = await api.get('/dashboard/stats');
  return response.data.data;
};

const fetchRecentActivity = async () => {
  const response = await api.get('/dashboard/recent-activity');
  return response.data.data;
};

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery('adminStats', fetchStats);
  const { data: activity, isLoading: activityLoading } = useQuery('recentActivity', fetchRecentActivity);

  const isLoading = statsLoading || activityLoading;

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
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400 mt-1">Platform overview and management</p>
        </div>

        {/* Primary Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Patients" value={stats?.totalPatients || 0} change={`+${stats?.newPatientsThisMonth || 0} this month`} changeType="positive" icon={Users} />
          <StatCard title="Active Subscriptions" value={stats?.activeSubscriptions || 0} change={`+${stats?.newSubscriptionsThisMonth || 0} this month`} changeType="positive" icon={Pill} />
          <StatCard title="Partner Pharmacies" value={stats?.totalPharmacies || 0} icon={Store} />
          <StatCard title="Monthly Revenue" value={`Rs. ${(stats?.estimatedMonthlyRevenue || 0).toLocaleString()}`} change="10% commission" changeType="positive" icon={DollarSign} />
        </div>

        {/* Secondary Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-400 font-medium">Pending Orders</p>
                <p className="text-3xl font-bold text-white mt-1">{stats?.pendingOrders || 0}</p>
              </div>
              <div className="bg-amber-500/10 p-3 rounded-xl">
                <Clock className="h-6 w-6 text-amber-400" />
              </div>
            </div>
          </div>
          <div className="card bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border-blue-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-400 font-medium">Total Orders</p>
                <p className="text-3xl font-bold text-white mt-1">{stats?.totalOrders || 0}</p>
              </div>
              <div className="bg-blue-500/10 p-3 rounded-xl">
                <ShoppingCart className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </div>
          <div className="card bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-400 font-medium">Commission Est.</p>
                <p className="text-3xl font-bold text-white mt-1">Rs. {(stats?.commissionEstimate || 0).toLocaleString()}</p>
              </div>
              <div className="bg-emerald-500/10 p-3 rounded-xl">
                <CreditCard className="h-6 w-6 text-emerald-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold">Recent Orders</h2>
                <p className="text-sm text-gray-500">Latest medicine deliveries</p>
              </div>
              <Link to="/orders" className="btn-ghost text-sm flex items-center gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {activity?.recentOrders && activity.recentOrders.length > 0 ? (
              <div className="space-y-3">
                {activity.recentOrders.slice(0, 5).map((order) => (
                  <div key={order._id} className="flex items-center justify-between p-4 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        order.status === 'delivered' ? 'bg-green-500/10' :
                        order.status === 'pending' ? 'bg-yellow-500/10' : 'bg-blue-500/10'
                      }`}>
                        <Package className={`h-5 w-5 ${
                          order.status === 'delivered' ? 'text-green-400' :
                          order.status === 'pending' ? 'text-yellow-400' : 'text-blue-400'
                        }`} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Order #{order._id.slice(-6)}</p>
                        <p className="text-xs text-gray-500">{order.patient?.name} • {order.pharmacy?.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">Rs. {order.totalAmount}</p>
                      <p className="text-xs text-gray-500">{format(new Date(order.createdAt), 'MMM d')}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No recent orders</p>
              </div>
            )}
          </div>

          {/* New Subscriptions */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold">New Subscriptions</h2>
                <p className="text-sm text-gray-500">Recently created recurring orders</p>
              </div>
              <Link to="/subscriptions" className="btn-ghost text-sm flex items-center gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {activity?.recentSubscriptions && activity.recentSubscriptions.length > 0 ? (
              <div className="space-y-3">
                {activity.recentSubscriptions.slice(0, 5).map((sub) => (
                  <div key={sub._id} className="flex items-center justify-between p-4 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        sub.status === 'active' ? 'bg-emerald-500/10' : 'bg-gray-700'
                      }`}>
                        <Pill className={`h-5 w-5 ${
                          sub.status === 'active' ? 'text-emerald-400' : 'text-gray-500'
                        }`} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{sub.medications?.map(m => m.name).slice(0, 2).join(', ')}</p>
                        <p className="text-xs text-gray-500">{sub.patient?.name} • {sub.pharmacy?.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">Rs. {sub.totalAmount}/mo</p>
                      <p className="text-xs text-gray-500">{format(new Date(sub.createdAt), 'MMM d')}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Pill className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No recent subscriptions</p>
              </div>
            )}
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="mt-8 card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold">Pending Verifications</h2>
              <p className="text-sm text-gray-500">Prescriptions awaiting pharmacist review</p>
            </div>
            <Link to="/prescriptions" className="btn-ghost text-sm flex items-center gap-1">
              Review All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {activity?.recentPrescriptions && activity.recentPrescriptions.filter(p => p.status === 'pending').length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activity.recentPrescriptions
                .filter(p => p.status === 'pending')
                .slice(0, 6)
                .map((prescription) => (
                  <div key={prescription._id} className="border border-gray-700 rounded-xl p-4 hover:border-emerald-500/50 hover:bg-gray-800 transition-all">
                    <div className="flex items-start gap-3">
                      <img 
                        src={prescription.imageUrl} 
                        alt="Prescription" 
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{prescription.patient?.name}</p>
                        <p className="text-xs text-gray-500">{format(new Date(prescription.createdAt), 'MMM d, yyyy')}</p>
                        <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          <AlertCircle className="h-3 w-3" />
                          Pending Review
                        </span>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-emerald-600 text-white py-2.5 rounded-lg hover:bg-emerald-500 transition-colors text-sm font-medium">
                      Verify Now
                    </button>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-emerald-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-emerald-400" />
              </div>
              <p className="text-gray-500 font-medium">All prescriptions verified!</p>
              <p className="text-sm text-gray-600 mt-1">No pending reviews</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
