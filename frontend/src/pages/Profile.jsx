import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ArrowLeft, User, Mail, Calendar, Settings, LogOut, ChevronRight, History as HistoryIcon, ShieldCheck } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="full-bg-restaurant">
      <div className="relative z-10 min-h-screen text-white font-sans selection:bg-primary selection:text-white pb-20">
        <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl px-8 py-4 flex items-center justify-between border-b border-white/10 shadow-2xl">
          <button onClick={() => navigate('/')} className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-shadow"><ArrowLeft size={20} /> Menu</button>
          <h1 className="text-3xl font-extrabold text-primary uppercase tracking-tighter text-shadow">Profile</h1>
          <div className="w-20"></div>
        </header>

        <section className="px-8 py-12 max-w-2xl mx-auto space-y-8">
          {/* User Card */}
          <div className="glass-morphism rounded-[3rem] overflow-hidden p-12 text-center group hover:bg-white/5 transition-all border border-white/5">
            <div className="relative inline-block mb-8">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center text-primary shadow-2xl group-hover:scale-110 transition-transform border border-primary/20 backdrop-blur-md">
                <User size={64} />
              </div>
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-black/40 shadow-xl"></div>
            </div>
            
            <h2 className="text-4xl font-black uppercase tracking-tight mb-2 text-white group-hover:text-primary transition-colors text-shadow">{user.username}</h2>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] italic mb-10">Premium Foodie Since 2026</p>
            
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-4 bg-black/40 px-6 py-4 rounded-2xl border border-white/5 group/item hover:bg-black/60 transition-all">
                <Mail size={18} className="text-primary" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Email Address</p>
                  <p className="font-bold tracking-tight text-sm">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-black/40 px-6 py-4 rounded-2xl border border-white/5 group/item hover:bg-black/60 transition-all">
                <Calendar size={18} className="text-secondary" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Member Since</p>
                  <p className="font-bold tracking-tight text-sm">March 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 gap-4">
            <button onClick={() => navigate('/history')} className="glass-morphism-dark hover:bg-white/10 px-8 py-6 rounded-3xl flex items-center justify-between border border-white/5 transition-all group shadow-xl">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all"><HistoryIcon size={20} /></div>
                <span className="text-lg font-black uppercase tracking-widest group-hover:text-primary transition-colors">View Order History</span>
              </div>
              <ChevronRight size={24} className="text-gray-600 group-hover:text-primary transition-all group-hover:translate-x-2" />
            </button>
            
            <button className="glass-morphism-dark hover:bg-white/10 px-8 py-6 rounded-3xl flex items-center justify-between border border-white/5 transition-all group shadow-xl">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all"><Settings size={20} /></div>
                <span className="text-lg font-black uppercase tracking-widest group-hover:text-secondary transition-colors">Account Settings</span>
              </div>
              <ChevronRight size={24} className="text-gray-600 group-hover:text-secondary transition-all group-hover:translate-x-2" />
            </button>
            
            <button onClick={handleLogout} className="bg-red-500/10 hover:bg-red-500 px-8 py-6 rounded-3xl flex items-center justify-between border border-red-500/20 transition-all group shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 group-hover:bg-white group-hover:text-red-500 transition-all"><LogOut size={20} /></div>
                <span className="text-lg font-black uppercase tracking-widest text-red-500 group-hover:text-white transition-colors">Logout Securely</span>
              </div>
              <ChevronRight size={24} className="text-red-500 group-hover:text-white transition-all group-hover:translate-x-2" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-2 pt-8 opacity-30">
            <div className="flex items-center gap-2 text-gray-500">
              <ShieldCheck size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">Full Heart Kitchen Secured</span>
            </div>
            <p className="text-[8px] font-bold uppercase tracking-[0.4em]">v1.0.0 Stable</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
