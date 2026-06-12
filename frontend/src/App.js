// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { QueryClient, QueryClientProvider } from 'react-query';
// import { Toaster } from 'react-hot-toast';

// import LandingPage from './pages/LandingPage';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import PatientDashboard from './pages/PatientDashboard';
// import AdminDashboard from './pages/AdminDashboard';
// import Prescriptions from './pages/Prescriptions';
// import Subscriptions from './pages/Subscriptions';
// import Orders from './pages/Orders';
// import PharmacyManagement from './pages/PharmacyManagement';

// import Navbar from './components/Navbar';
// import ProtectedRoute from './components/ProtectedRoute';

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: { retry: 1, refetchOnWindowFocus: false },
//   },
// });

// function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <Router>
//         <div className="min-h-screen bg-gray-900 text-white font-sans">
//           <Navbar />
//           <main>
//             <Routes>
//               <Route path="/" element={<LandingPage />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route path="/dashboard" element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>} />
//               <Route path="/prescriptions" element={<ProtectedRoute><Prescriptions /></ProtectedRoute>} />
//               <Route path="/subscriptions" element={<ProtectedRoute><Subscriptions /></ProtectedRoute>} />
//               <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
//               <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
//               <Route path="/pharmacies" element={<ProtectedRoute adminOnly><PharmacyManagement /></ProtectedRoute>} />
//             </Routes>
//           </main>
//           <Toaster 
//             position="top-right" 
//             toastOptions={{
//               duration: 4000,
//               style: {
//                 background: '#1f2937',
//                 color: '#fff',
//                 border: '1px solid #374151',
//               },
//             }}
//           />
//         </div>
//       </Router>
//     </QueryClientProvider>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { Pill } from 'lucide-react';

import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Prescriptions from './pages/Prescriptions';
import Subscriptions from './pages/Subscriptions';
import Orders from './pages/Orders';
import PharmacyManagement from './pages/PharmacyManagement';

import ProtectedRoute from './components/ProtectedRoute';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

function GlobalNavbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#1AA66B]/20 bg-[#071812]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-[#29D28B] p-1.5 rounded-lg">
              <Pill className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold">Dawa Ghar</span>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-[#B8C7C1]">
            <a href="#how-it-works" className="hover:text-white">How It Works</a>
            <a href="#patients" className="hover:text-white">For Patients</a>
            <a href="#pharmacies" className="hover:text-white">For Pharmacies</a>
            <a href="#about" className="hover:text-white">About</a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-[#B8C7C1] hover:text-[#29D28B]">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary text-sm">
              Get Started
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-900 text-white font-sans">

          {/* GLOBAL NAVBAR */}
          <GlobalNavbar />

          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/dashboard" element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>} />
              <Route path="/prescriptions" element={<ProtectedRoute><Prescriptions /></ProtectedRoute>} />
              <Route path="/subscriptions" element={<ProtectedRoute><Subscriptions /></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

              <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
              <Route path="/pharmacies" element={<ProtectedRoute adminOnly><PharmacyManagement /></ProtectedRoute>} />
            </Routes>
          </main>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1f2937',
                color: '#fff',
                border: '1px solid #374151',
              },
            }}
          />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;