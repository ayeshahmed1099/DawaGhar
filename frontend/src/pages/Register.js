// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';
// import { Pill, Loader2, Eye, EyeOff, ArrowLeft, User, Phone, MapPin, Calendar } from 'lucide-react';
// import toast from 'react-hot-toast';

// export default function Register() {
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '+92',
//     password: '',
//     confirmPassword: '',
//     email: '',
//     address: { street: '', city: '', province: '' },
//     dateOfBirth: '',
//     gender: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const { register, isLoading, error, clearError } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name.startsWith('address.')) {
//       const field = name.split('.')[1];
//       setFormData(prev => ({ ...prev, address: { ...prev.address, [field]: value } }));
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     clearError();
//     if (formData.password !== formData.confirmPassword) {
//       toast.error('Passwords do not match');
//       return;
//     }
//     if (!formData.phone.match(/^\+92[0-9]{10}$/)) {
//       toast.error('Please enter a valid Pakistani phone number');
//       return;
//     }
//     const { confirmPassword, ...submitData } = formData;
//     const success = await register(submitData);
//     if (success) {
//       toast.success('Account created!');
//       navigate('/dashboard');
//     } else {
//       toast.error(error || 'Registration failed');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-2xl mx-auto">
//         <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-emerald-400 mb-8 transition-colors">
//           <ArrowLeft className="h-4 w-4" />
//           Back to home
//         </Link>

//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 rounded-2xl mb-6">
//             <Pill className="h-8 w-8 text-white" />
//           </div>
//           <h2 className="text-3xl font-bold text-white">Create your account</h2>
//           <p className="mt-2 text-gray-400">Join Dawa Ghar and never miss a dose</p>
//         </div>

//         <div className="card">
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div className="grid md:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
//                 <div className="relative">
//                   <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
//                   <input name="name" type="text" value={formData.name} onChange={handleChange}
//                     className="input-field pl-11" placeholder="Muhammad Ali" required />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-300 mb-2">Phone</label>
//                 <div className="relative">
//                   <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
//                   <input name="phone" type="tel" value={formData.phone} onChange={handleChange}
//                     className="input-field pl-11" placeholder="+923001234567" pattern="^\+92[0-9]{10}$" required />
//                 </div>
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-300 mb-2">Password</label>
//                 <div className="relative">
//                   <input name="password" type={showPassword ? 'text' : 'password'} value={formData.password}
//                     onChange={handleChange} className="input-field pr-12" placeholder="••••••••" required minLength={6} />
//                   <button type="button" onClick={() => setShowPassword(!showPassword)}
//                     className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-300">
//                     {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                   </button>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-300 mb-2">Confirm Password</label>
//                 <input name="confirmPassword" type="password" value={formData.confirmPassword}
//                   onChange={handleChange} className="input-field" placeholder="••••••••" required />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-gray-300 mb-2">Email (Optional)</label>
//               <input name="email" type="email" value={formData.email} onChange={handleChange}
//                 className="input-field" placeholder="ali@example.com" />
//             </div>

//             <div className="border-t border-gray-700 pt-5">
//               <h3 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
//                 <MapPin className="h-4 w-4 text-emerald-400" />
//                 Delivery Address
//               </h3>
//               <div className="grid md:grid-cols-2 gap-4">
//                 <div className="md:col-span-2">
//                   <input name="address.street" type="text" value={formData.address.street}
//                     onChange={handleChange} className="input-field" placeholder="Street Address" required />
//                 </div>
//                 <div>
//                   <input name="address.city" type="text" value={formData.address.city}
//                     onChange={handleChange} className="input-field" placeholder="City" required />
//                 </div>
//                 <div>
//                   <select name="address.province" value={formData.address.province}
//                     onChange={handleChange} className="input-field" required>
//                     <option value="">Select Province</option>
//                     <option value="Punjab">Punjab</option>
//                     <option value="Sindh">Sindh</option>
//                     <option value="KPK">KPK</option>
//                     <option value="Balochistan">Balochistan</option>
//                     <option value="Islamabad">Islamabad</option>
//                     <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-300 mb-2">Date of Birth</label>
//                 <div className="relative">
//                   <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
//                   <input name="dateOfBirth" type="date" value={formData.dateOfBirth}
//                     onChange={handleChange} className="input-field pl-11" />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-300 mb-2">Gender</label>
//                 <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
//                   <option value="">Select</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
//             </div>

//             {error && (
//               <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm">
//                 {error}
//               </div>
//             )}

//             <button type="submit" disabled={isLoading}
//               className="w-full btn-primary py-3.5 flex items-center justify-center gap-2">
//               {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Create Account'}
//             </button>
//           </form>

//           <div className="mt-6 text-center">
//             <p className="text-sm text-gray-500">
//               Already have an account?{' '}
//               <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-semibold">Sign in</Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  Pill,
  Loader2,
  Eye,
  EyeOff,
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '+92',
    password: '',
    confirmPassword: '',
    email: '',
    address: {
      street: '',
      city: '',
      province: ''
    },
    dateOfBirth: '',
    gender: ''
  });

  const [showPassword, setShowPassword] = useState(false);

  const { register, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('address.')) {
      const field = name.split('.')[1];

      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [field]: value
        }
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    clearError();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!formData.phone.match(/^\+92[0-9]{10}$/)) {
      toast.error('Please enter a valid Pakistani phone number');
      return;
    }

    const { confirmPassword, ...submitData } = formData;

    const success = await register(submitData);

    if (success) {
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } else {
      toast.error(error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#071812] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-[#29D28B] mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#29D28B] rounded-3xl mb-6 shadow-lg shadow-[#29D28B]/30">
            <Pill className="h-10 w-10 text-white" />
          </div>

          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-3 text-gray-400">
            Join Dawa Ghar and get your medicines delivered automatically
          </p>
        </div>

        <div className="bg-[#0B2219] border border-[#1AA66B]/30 rounded-3xl p-8 shadow-2xl">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User className="absolute left-4 top-4 h-5 w-5 text-[#29D28B]" />

                  <input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Muhammad Ali"
                    required
                    className="w-full pl-12 pr-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone className="absolute left-4 top-4 h-5 w-5 text-[#29D28B]" />

                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+923001234567"
                    pattern="^\+92[0-9]{10}$"
                    required
                    className="w-full pl-12 pr-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
                  />
                </div>
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 text-gray-400 hover:text-[#29D28B]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Confirm Password
                </label>

                <input
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
                />
              </div>

            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Email (Optional)
              </label>

              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ali@example.com"
                className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
              />
            </div>
                        <div className="border-t border-[#1AA66B]/20 pt-6">

              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#29D28B]" />
                Delivery Address
              </h3>

              <div className="grid gap-4">

                <input
                  name="address.street"
                  type="text"
                  value={formData.address.street}
                  onChange={handleChange}
                  placeholder="Street Address"
                  required
                  className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
                />

                <div className="grid md:grid-cols-2 gap-4">

                  <input
                    name="address.city"
                    type="text"
                    value={formData.address.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                    className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#29D28B]"
                  />

                  <select
                    name="address.province"
                    value={formData.address.province}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white focus:outline-none focus:border-[#29D28B]"
                  >
                    <option value="">Select Province</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Sindh">Sindh</option>
                    <option value="KPK">KPK</option>
                    <option value="Balochistan">Balochistan</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                  </select>

                </div>

              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Date of Birth
                </label>

                <div className="relative">

                  <Calendar className="absolute left-4 top-4 h-5 w-5 text-[#29D28B]" />

                  <input
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white focus:outline-none focus:border-[#29D28B]"
                  />

                </div>
              </div>

              <div>

                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Gender
                </label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#071812] border border-[#1AA66B]/40 rounded-xl text-white focus:outline-none focus:border-[#29D28B]"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>

              </div>

            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#29D28B] hover:bg-[#1AA66B] text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-[#29D28B]/20 hover:shadow-[#29D28B]/40 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>

          </form>

          <div className="mt-8 text-center border-t border-[#1AA66B]/20 pt-6">

            <p className="text-gray-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-[#29D28B] hover:text-[#F5B842] font-semibold transition-colors"
              >
                Sign In
              </Link>
            </p>

          </div>

        </div>
      </div>
    </div>
  );
}