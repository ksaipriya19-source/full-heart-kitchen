import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
    const payload = isSignup ? { username: email.split('@')[0], email, password } : { email, password };

    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, payload);
      login(res.data.user);
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Something went wrong');
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full flex flex-col items-center justify-center bg-black">
      {/* Full Screen Background with High Blur */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 blur-sm"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80')" }}
      ></div>
      
      {/* Darker Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black/90"></div>

      {/* Main Content Area - Absolutely Centered */}
      <div className="relative z-50 w-full max-w-xl px-8 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-700">
        
        {/* Brand Identity */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter italic uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            Full Heart <span className="text-primary">Kitchen</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base uppercase tracking-[0.6em] font-black opacity-70">
            Premium Quality Food Delivery
          </p>
        </div>

        {/* Dynamic Title */}
        <h2 className="text-3xl font-black text-white mb-12 uppercase tracking-[0.3em] border-b-4 border-primary px-8 pb-4">
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h2>

        {/* Error Notification */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-xs py-4 px-10 rounded-full mb-10 font-black uppercase tracking-widest animate-bounce">
            {error}
          </div>
        )}

        {/* Centered Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-12">
          <div className="flex flex-col items-center">
            <label className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b-2 border-white/10 text-white placeholder-gray-700 focus:outline-none focus:border-primary transition-all font-black text-center text-3xl py-4"
              placeholder="ENTER EMAIL"
              required
            />
          </div>

          <div className="flex flex-col items-center">
            <label className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b-2 border-white/10 text-white placeholder-gray-700 focus:outline-none focus:border-primary transition-all font-black text-center text-3xl py-4"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="flex justify-center pt-6">
            <button
              type="submit"
              className="w-full max-w-xs bg-primary hover:bg-red-600 text-white font-black py-6 rounded-full transition-all transform hover:scale-110 active:scale-90 shadow-[0_15px_50px_rgba(255,77,77,0.3)] uppercase tracking-[0.4em] text-sm"
            >
              {isSignup ? 'Start Now' : 'Sign In Now'}
            </button>
          </div>
        </form>

        {/* Center Footer */}
        <div className="mt-20 flex flex-col items-center w-full">
          <div className="flex items-center gap-4 mb-8 w-full opacity-30">
            <div className="h-[1px] bg-white flex-1"></div>
            <span className="text-[10px] font-black uppercase tracking-widest">Or connect with</span>
            <div className="h-[1px] bg-white flex-1"></div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">
              {isSignup ? 'Already have an account?' : "New to the kitchen?"}
            </p>
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="text-primary hover:text-white transition-all font-black uppercase tracking-[0.4em] text-lg border-b-2 border-primary/40 hover:border-primary pb-2"
            >
              {isSignup ? 'Login' : 'Join Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
