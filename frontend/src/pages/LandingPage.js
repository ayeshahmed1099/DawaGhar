import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Pill, MessageCircle, Truck, Shield, Clock, ChevronRight, HeartPulse, 
  Smartphone, Package, CheckCircle, Star, ArrowRight, Play, Zap, MapPin,
  CreditCard, Bell, Users, ArrowUpRight, Phone, Mail
} from 'lucide-react';


export default function LandingPage() {
  return (
    <div className="bg-[#071812] text-white">
      {/* Navbar
      <nav className="border-b border-[#1AA66B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <Pill className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">Dawa Ghar</span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
              <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              <a href="#patients" className="hover:text-white transition-colors">For Patients</a>
              <a href="#pharmacies" className="hover:text-white transition-colors">For Pharmacies</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Sign In</Link>
              <Link to="/register" className="btn-primary text-sm">Start Free</Link>
            </div>
          </div>
        </div>
      </nav> */}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#071812]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#29D28B]/10 text-[#29D28B] px-4 py-2 rounded-full text-sm font-medium mb-8 border border-[#29D28B]/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#29D28B]"></span>
                </span>
                Now serving Lahore, Karachi & Islamabad
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                Your monthly<br />
                <span className="gradient-text">medicines,</span><br />
                delivered<br />
                <span className="underline decoration-emerald-500 decoration-4 underline-offset-4">automatically</span>
              </h1>

              <p className="urdu-text text-2xl text-[#B8C7C1] mt-6 mb-8">
                دوا گھر — ہر مہینے دوا گھر
              </p>

              <p className="text-lg text-[#B8C7C1] max-w-md leading-relaxed">
                Managing diabetes or hypertension? Simply WhatsApp your prescription once. 
                We handle every monthly refill and deliver straight to your door — no pharmacy visits needed.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/923113119294" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us Now
                </a>
                <a href="#how-it-works" className="btn-secondary inline-flex items-center justify-center gap-2">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-8 flex items-center gap-6 text-sm text-[#8EA69D]">
                <span className="flex items-center gap-1.5">
                  <Shield className="h-4 w-4" /> Licensed Pharmacies Only
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> On-Time Every Month
                </span>
              </div>
            </div>

            {/* WhatsApp Chat Mockup */}
            <div className="hidden lg:block">
              <div className="relative mx-auto w-80">
                <div className="bg-[#0D241B] rounded-[2.5rem] p-4 shadow-2xl border border-[#1AA66B]/20">
                  <div className="bg-[#071812] rounded-[2rem] p-4 h-[520px] overflow-hidden">
                    {/* Chat Header */}
                    <div className="flex items-center gap-3 pb-4 border-b border-[#1AA66B]/20">
                      <div className="w-10 h-10 bg-[#29D28B] rounded-full flex items-center justify-center">
                        <Pill className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Dawa Ghar</p>
                        <p className="text-xs text-[#29D28B]">online</p>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="mt-4 space-y-3">
                      <div className="flex justify-end">
                        <div className="bg-[#1AA66B] rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]">
                          <p className="text-sm">Hi! I need my diabetes medicines monthly</p>
                          <p className="text-xs text-emerald-200 mt-1 text-right">10:32 AM</p>
                        </div>
                      </div>

                      <div className="flex">
                        <div className="bg-[#0D241B] rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%]">
                          <p className="text-sm text-[#D8E5DF]">Got it! I can see:</p>
                          <div className="mt-2 bg-[#071812] rounded-lg p-3">
                            <p className="text-sm text-[#D8E5DF]">• Metformin 500mg × 60</p>
                            <p className="text-sm text-[#D8E5DF]">• Amlodipine 5mg × 30</p>
                          </div>
                          <p className="text-sm text-[#D8E5DF] mt-2">Set up monthly delivery?</p>
                          <p className="text-xs text-[#8EA69D] mt-1">10:33 AM</p>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="bg-[#1AA66B] rounded-2xl rounded-tr-sm px-4 py-2 max-w-[60%]">
                          <p className="text-sm">Yes please! 🙏</p>
                        </div>
                      </div>

                      <div className="flex">
                        <div className="bg-[#0D241B] rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%]">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="h-4 w-4 text-[#29D28B]" />
                            <span className="text-sm font-semibold text-[#29D28B]">Subscription created!</span>
                          </div>
                          <p className="text-sm text-[#D8E5DF]">First delivery: Tomorrow, 2-5 PM</p>
                          <p className="text-sm text-[#D8E5DF]">Monthly on the 1st</p>
                          <p className="text-xs text-[#8EA69D] mt-1">10:33 AM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-[#29D28B] text-white px-4 py-2 rounded-xl shadow-lg animate-float">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    <span className="text-sm font-semibold">Arrives in 20 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar - Teal */}
      <section className="bg-[#1AA66B] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-white">26M+</p>
              <p className="mt-2 text-emerald-100 text-sm font-medium">Diabetics in Pakistan</p>
              <p className="text-emerald-200 text-xs">need regular medication</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">30%</p>
              <p className="mt-2 text-emerald-100 text-sm font-medium">Patients skip doses</p>
              <p className="text-emerald-200 text-xs">due to supply gaps</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">48hrs</p>
              <p className="mt-2 text-emerald-100 text-sm font-medium">Average setup time</p>
              <p className="text-emerald-200 text-xs">from WhatsApp to first delivery</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">200+</p>
              <p className="mt-2 text-emerald-100 text-sm font-medium">Partner pharmacies</p>
              <p className="text-emerald-200 text-xs">across 3 major cities</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - 4 Steps */}
      <section id="how-it-works" className="py-24 bg-[#071812]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#29D28B] text-sm font-semibold uppercase tracking-wider mb-2">Simple 4-Step Process</p>
            <h2 className="text-4xl font-bold">From prescription to doorstep</h2>
            <p className="mt-4 text-[#B8C7C1]">We made it as easy as chatting with a friend on WhatsApp.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                num: '01', 
                icon: MessageCircle, 
                title: 'WhatsApp Your Prescription', 
                desc: 'Send a clear photo of your doctors prescription to our WhatsApp number. No app download, no signup hassle.' 
              },
              { 
                num: '02', 
                icon: Shield, 
                title: 'We Verify & Build Your Plan', 
                desc: 'Our pharmacists review your prescription, identify your medicines, and set up a personalized monthly refill schedule.' 
              },
              { 
                num: '03', 
                icon: MapPin, 
                title: 'Routed to Partner Pharmacy', 
                desc: 'Your order is sent to a licensed partner pharmacy near you who prepares the exact medicines from your prescription.' 
              },
              { 
                num: '04', 
                icon: Truck, 
                title: 'Monthly Home Delivery', 
                desc: 'Every month, your medicines arrive at your door. We send a WhatsApp reminder 3 days before dispatch. Zero effort.' 
              },
            ].map((step, idx) => (
              <div key={idx} className="card-hover relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-[#29D28B]/10 p-3 rounded-xl">
                    <step.icon className="h-6 w-6 text-[#29D28B]" />
                  </div>
                  <span className="text-4xl font-bold text-gray-700">{step.num}</span>
                </div>
                <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                <p className="text-[#B8C7C1] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0D241B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#29D28B] text-sm font-semibold uppercase tracking-wider mb-2">Patient Stories</p>
            <h2 className="text-4xl font-bold">Real people, real relief</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                stars: 5,
                quote: "Mere bachay mujhe har mahine dawai dilwane ke liye tension mein rehte thay. Ab Dawa Ghar ki wajah se khud aa jaati hai. Bohat sukoon mila.",
                quoteEn: "My children used to stress every month getting my medicines. Now with Dawa Ghar, they arrive on their own. So much peace of mind.",
                name: "Amjad Hussain",
                age: "67",
                condition: "Type 2 Diabetes • Lahore"
              },
              {
                stars: 5,
                quote: "WhatsApp par prescription bheja aur kal subah medicines aa gayi. Mujhe kahi nahi jaana para. Ye service best hai.",
                quoteEn: "I sent the prescription on WhatsApp and the medicines arrived the next morning. I didn't have to go anywhere. This service is the best.",
                name: "Nasreen Bibi",
                age: "58",
                condition: "Hypertension • Karachi"
              },
              {
                stars: 5,
                quote: "I tried other services but they were unreliable. Dawa Ghar has been consistent for 6 months. The pharmacist also called to confirm my dosage.",
                quoteEn: "",
                name: "Tariq Mehmood",
                age: "52",
                condition: "Diabetes + Hypertension • Islamabad"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="card">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-[#D8E5DF] text-sm leading-relaxed mb-4 italic">
                  "{testimonial.quote}"
                </p>
                {testimonial.quoteEn && (
                  <p className="text-[#8EA69D] text-xs leading-relaxed mb-4">
                    {testimonial.quoteEn}
                  </p>
                )}
                <div className="pt-4 border-t border-[#1AA66B]/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#29D28B]/20 rounded-full flex items-center justify-center">
                      <span className="text-[#29D28B] font-bold text-sm">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}, {testimonial.age}</p>
                      <p className="text-[#8EA69D] text-xs">{testimonial.condition}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Pharmacies */}
      <section className="py-16 bg-[#071812] border-t border-[#1AA66B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[#8EA69D] text-sm uppercase tracking-wider mb-8">Trusted Partner Pharmacies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {['MedCity', 'CureRx', 'HealthPlus', 'Al-Shifa', 'PharmaPak', 'DawaStore'].map((pharmacy, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-[#0D241B] px-4 py-2 rounded-lg border border-[#1AA66B]/20">
                <div className="w-8 h-8 bg-[#29D28B]/20 rounded-md flex items-center justify-center">
                  <span className="text-[#29D28B] font-bold text-xs">{pharmacy.slice(0,2)}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#D8E5DF]">{pharmacy}</p>
                  <p className="text-xs text-[#8EA69D]">{['Lahore', 'Karachi', 'Islamabad', 'Lahore', 'Karachi', 'Islamabad'][idx]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Pharmacy Partners */}
      <section id="pharmacies" className="py-24 bg-[#0D241B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#29D28B] text-sm font-semibold uppercase tracking-wider mb-2">For Pharmacy Partners</p>
              <h2 className="text-4xl font-bold mb-2">Turn one-time customers</h2>
              <h2 className="text-4xl font-bold gradient-text mb-6">into lifetime subscribers</h2>
              <p className="text-[#B8C7C1] leading-relaxed mb-8">
                Join our partner network and receive a steady stream of verified prescription orders every month. 
                We handle customer acquisition, delivery logistics, and payment collection. You focus on dispensing quality medicines.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-[#29D28B]/10 p-2 rounded-lg">
                    <Users className="h-5 w-5 text-[#29D28B]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Guaranteed Monthly Customers</p>
                    <p className="text-[#8EA69D] text-xs">Each subscription is a recurring customer — no ad spend, no walk-ins needed.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#29D28B]/10 p-2 rounded-lg">
                    <Shield className="h-5 w-5 text-[#29D28B]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Pre-Verified Prescriptions</p>
                    <p className="text-[#8EA69D] text-xs">Every order arrives with a pharmacist-reviewed prescription. Zero guesswork.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#29D28B]/10 p-2 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-[#29D28B]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Grow Your Revenue</p>
                    <p className="text-[#8EA69D] text-xs">Average partner pharmacy sees 40% revenue increase within 3 months.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#29D28B]/10 p-2 rounded-lg">
                    <Zap className="h-5 w-5 text-[#29D28B]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Fast Commission Payouts</p>
                    <p className="text-[#8EA69D] text-xs">Weekly settlements directly to your bank account. Transparent reporting.</p>
                  </div>
                </div>
              </div>

              <Link to="/register" className="btn-primary inline-flex items-center gap-2">
                Register Your Pharmacy
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Partner Dashboard Preview */}
            <div className="relative">
              <div className="bg-[#071812] rounded-2xl p-6 border border-[#1AA66B]/20 shadow-2xl">
                <h3 className="font-semibold mb-4 text-[#D8E5DF]">Partner Dashboard Preview</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-[#0D241B] rounded-xl p-4">
                    <p className="text-[#8EA69D] text-xs">Active Subscriptions</p>
                    <p className="text-2xl font-bold text-white">142</p>
                  </div>
                  <div className="bg-[#0D241B] rounded-xl p-4">
                    <p className="text-[#8EA69D] text-xs">This Month's Orders</p>
                    <p className="text-2xl font-bold text-white">138</p>
                  </div>
                  <div className="bg-[#0D241B] rounded-xl p-4">
                    <p className="text-[#8EA69D] text-xs">Pending Dispatch</p>
                    <p className="text-2xl font-bold text-[#F5B842]">12</p>
                  </div>
                  <div className="bg-[#0D241B] rounded-xl p-4">
                    <p className="text-[#8EA69D] text-xs">Monthly Earnings</p>
                    <p className="text-2xl font-bold text-[#29D28B]">Rs 84,600</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-[#8EA69D] uppercase tracking-wider">Latest Orders</p>
                  {[
                    { id: '#DG-1841', med: 'Metformin 500mg', status: 'Ready' },
                    { id: '#DG-1840', med: 'Lisinopril 10mg', status: 'Dispatched' },
                    { id: '#DG-1839', med: 'Atorvastatin 20mg', status: 'Delivered' },
                  ].map((order, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-[#0D241B] rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#8EA69D]">{order.id}</span>
                        <span className="text-sm text-[#D8E5DF]">{order.med}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        order.status === 'Ready' ? 'bbg-[#F5B842]/20 text-amber-400' :
                        order.status === 'Dispatched' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-[#29D28B]/20 text-[#29D28B]'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-[#29D28B] to-[#1AA66B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="urdu-text text-3xl text-white/80 mb-4">آج ہی شروع کریں</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Never miss a dose again
          </h2>
          <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
            Join 15,000+ patients who trust Dawa Ghar for their monthly chronic care medicines. 
            Setup takes less than 2 minutes on WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/923113119294" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp: +92 311 DAWA GHR
            </a>
            <Link to="/register" className="bg-emerald-800 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-900 transition-all inline-flex items-center justify-center gap-2 border border-emerald-600">
              <Users className="h-5 w-5" />
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#071812] border-t border-[#1AA66B]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#29D28B] p-1.5 rounded-lg">
                  <Pill className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">Dawa Ghar</span>
              </div>
              <p className="text-[#8EA69D] text-sm leading-relaxed mb-6">
                Pakistan's trusted chronic care medicine subscription platform.
              </p>
              <div className="space-y-2 text-sm text-[#8EA69D]">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> +92 311 DAWA GHR
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> hello@dawaghar.pk
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Lahore • Karachi • Islamabad
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Patients</h4>
              <ul className="space-y-3 text-sm text-[#8EA69D]">
                <li><a href="#" className="hover:text-[#29D28B] transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-[#29D28B] transition-colors">Supported Medicines</a></li>
                <li><a href="#" className="hover:text-[#29D28B] transition-colors">Delivery Areas</a></li>
                <li><a href="#" className="hover:text-[#29D28B] transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-[#29D28B] transition-colors">Track Order</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Pharmacies</h4>
              <ul className="space-y-3 text-sm text-[#8EA69D]">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Become a Partner</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Partner Dashboard</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Commission Structure</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-[#8EA69D]">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Our Mission</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-[#8EA69D]">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Pharmacy Licensing</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#1AA66B]/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#7A8F87]">© 2024 Dawa Ghar. All rights reserved.</p>
            <p className="text-sm text-[#7A8F87]">Regulated by DRAP. Licensed pharmacy operations.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TrendingUp(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
