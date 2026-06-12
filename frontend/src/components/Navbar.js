import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Pill, Menu, X, LogOut, LayoutDashboard, Shield, User, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="bg-emerald-500 p-2 rounded-xl group-hover:bg-emerald-400 transition-colors">
                <Pill className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Dawa Ghar</span>
              </Link>
              <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <a href="#patients" className="hover:text-white transition-colors">For Patients</a>
              <a href="#pharmacies" className="hover:text-white transition-colors">For Pharmacies</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="px-3 py-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg font-medium text-sm transition-all flex items-center gap-1.5">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link to="/prescriptions" className="px-3 py-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg font-medium text-sm transition-all">
                  Prescriptions
                </Link>
                <Link to="/subscriptions" className="px-3 py-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg font-medium text-sm transition-all">
                  Subscriptions
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="px-3 py-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg font-medium text-sm transition-all flex items-center gap-1.5">
                    <Shield className="h-4 w-4" />
                    Admin
                  </Link>
                )}

                <div className="relative ml-4">
                  <button 
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg font-medium text-sm transition-all"
                  >
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-emerald-400" />
                    </div>
                    <span className="max-w-[100px] truncate">{user?.name}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-xl shadow-lg border border-gray-700 py-2">
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10 text-sm font-medium flex items-center gap-2 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-gray-400 hover:text-emerald-400 font-medium text-sm transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2.5 px-5">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="block px-3 py-2.5 text-gray-400 hover:bg-emerald-500/10 hover:text-emerald-400 rounded-lg font-medium" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <Link to="/prescriptions" className="block px-3 py-2.5 text-gray-400 hover:bg-emerald-500/10 hover:text-emerald-400 rounded-lg font-medium" onClick={() => setMobileOpen(false)}>Prescriptions</Link>
                <Link to="/subscriptions" className="block px-3 py-2.5 text-gray-400 hover:bg-emerald-500/10 hover:text-emerald-400 rounded-lg font-medium" onClick={() => setMobileOpen(false)}>Subscriptions</Link>
                <Link to="/orders" className="block px-3 py-2.5 text-gray-400 hover:bg-emerald-500/10 hover:text-emerald-400 rounded-lg font-medium" onClick={() => setMobileOpen(false)}>Orders</Link>
                {isAdmin && (
                  <Link to="/admin" className="block px-3 py-2.5 text-gray-400 hover:bg-emerald-500/10 hover:text-emerald-400 rounded-lg font-medium" onClick={() => setMobileOpen(false)}>Admin Panel</Link>
                )}
                <button 
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  className="block w-full text-left px-3 py-2.5 text-red-400 hover:bg-red-500/10 rounded-lg font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-3 py-2.5 text-gray-400 hover:bg-gray-800 rounded-lg font-medium" onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link to="/register" className="block px-3 py-2.5 text-emerald-400 font-medium hover:bg-emerald-500/10 rounded-lg" onClick={() => setMobileOpen(false)}>Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
