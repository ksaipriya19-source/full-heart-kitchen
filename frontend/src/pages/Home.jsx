import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Search, ShoppingCart, History, User, LogOut, ChevronRight, Star } from 'lucide-react';

const categories = [
  { name: 'Tiffin', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80' },
  { name: 'Veg', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Non-veg', image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Soup', image: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Salads', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80' },
  { name: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },
  { name: 'Drinks', image: 'https://images.unsplash.com/photo-1547592110-8036e3c2852d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fries & Snacks', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80' },
  { name: 'Rolls & Wraps', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80' }
];

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:5000/api/recommendations/${user.id}`)
        .then(res => setRecommendations(res.data))
        .catch(err => console.error(err));
    }
  }, [user?.id]);

  const handleCategoryClick = (category) => {
    navigate(`/category/${category}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="full-bg-restaurant min-h-screen">
      <div className="relative z-10 text-white font-sans selection:bg-primary selection:text-white pb-20">
        
        {/* Header - Centered & Refined */}
        <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md px-4 py-6 border-b border-white/5 shadow-2xl">
          <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
            <h1 className="text-4xl font-black text-primary uppercase tracking-tighter italic drop-shadow-lg">
              Full Heart Kitchen
            </h1>
            
            <div className="w-full max-w-2xl relative group px-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for your favorite food..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-12 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/10 transition-all text-white placeholder-gray-500 font-bold text-center"
              />
              <Search className="absolute left-8 top-4.5 text-gray-500" size={20} />
              <button className="absolute right-6 top-2 bg-primary text-white px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-xl active:scale-95">Search</button>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              <button onClick={() => navigate('/cart')} className="group flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-all">
                <div className="p-2.5 rounded-2xl bg-white/5 group-hover:bg-primary/20 group-hover:text-primary transition-all border border-white/5">
                  <ShoppingCart size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Cart</span>
              </button>
              <button onClick={() => navigate('/history')} className="group flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-all">
                <div className="p-2.5 rounded-2xl bg-white/5 group-hover:bg-primary/20 group-hover:text-primary transition-all border border-white/5">
                  <History size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">History</span>
              </button>
              <button onClick={() => navigate('/profile')} className="group flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-all">
                <div className="p-2.5 rounded-2xl bg-white/5 group-hover:bg-primary/20 group-hover:text-primary transition-all border border-white/5">
                  <User size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Profile</span>
              </button>
              <button onClick={handleLogout} className="group flex flex-col items-center gap-1.5 text-gray-400 hover:text-red-500 transition-all">
                <div className="p-2.5 rounded-2xl bg-white/5 group-hover:bg-red-500/20 group-hover:text-red-500 transition-all border border-white/5">
                  <LogOut size={22} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Logout</span>
              </button>
            </nav>
          </div>
        </header>

        {/* Hero Section - Centered */}
        <section className="px-6 mt-12 mb-16 flex flex-col items-center">
          <div className="content-card w-full max-w-3xl rounded-[3rem] flex flex-col items-center justify-center p-12 text-center border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
            <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter text-white italic">
              Full Heart <span className="text-primary">Kitchen</span>
            </h2>
            <div className="h-1 w-24 bg-primary mb-4 rounded-full"></div>
            <p className="text-sm text-gray-500 font-black uppercase tracking-[0.4em]">Premium Quality Food Delivery</p>
          </div>
        </section>

        {/* Recommendations - Strictly Centered Rows */}
        {recommendations.length > 0 && (
          <section className="px-6 py-8 max-w-4xl mx-auto flex flex-col items-center">
            <h3 className="text-2xl font-black mb-10 text-white uppercase tracking-tighter border-b-4 border-primary pb-3 text-center px-8">Recommended For You</h3>
            <div className="w-full space-y-4">
              {recommendations.map((item) => (
                <div key={item._id} className="content-card rounded-[2rem] p-4 flex items-center gap-8 hover:bg-white/5 transition-all group cursor-pointer border border-white/5" onClick={() => navigate(`/category/${item.category}`)}>
                  <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 overflow-hidden rounded-2xl shadow-2xl border border-white/10">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => {e.target.src='https://via.placeholder.com/150?text=Food'}} />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors">{item.name}</h4>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">{item.category}</p>
                  </div>
                  <div className="text-right px-4 hidden md:block">
                    <span className="block text-3xl text-price tracking-tighter font-black">₹{item.price}</span>
                    <div className="flex items-center justify-end gap-1.5 text-yellow-400 font-black text-xs mt-1">
                      <Star size={14} fill="currentColor" /> {item.rating}
                    </div>
                  </div>
                  <ChevronRight size={24} className="text-gray-700 group-hover:text-primary transition-all group-hover:translate-x-2" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Categories - Centered List */}
        <section className="px-6 py-12 max-w-4xl mx-auto flex flex-col items-center">
          <h3 className="text-2xl font-black mb-10 text-white uppercase tracking-tighter border-b-4 border-primary pb-3 text-center px-8">Explore Menu</h3>
          <div className="w-full space-y-5">
            {categories.map((cat) => (
              <div
                key={cat.name}
                onClick={() => handleCategoryClick(cat.name)}
                className="content-card relative h-28 rounded-[2rem] overflow-hidden cursor-pointer group flex items-center hover:bg-white/5 transition-all p-3 border border-white/5"
              >
                <div className="w-24 h-24 md:w-32 md:h-20 flex-shrink-0 overflow-hidden rounded-2xl shadow-xl ml-2">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                </div>
                <div className="flex-1 px-8 text-center md:text-left">
                  <h4 className="text-2xl font-black uppercase tracking-tighter text-white group-hover:text-primary transition-all">{cat.name}</h4>
                  <p className="text-gray-500 text-[10px] font-black mt-1 uppercase tracking-[0.3em]">View Specials</p>
                </div>
                <div className="px-8 hidden md:block">
                  <div className="bg-white/5 text-white p-3 rounded-2xl shadow-lg group-hover:bg-primary transition-all group-hover:scale-110 border border-white/10">
                    <ChevronRight size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer - Centered */}
        <footer className="mt-20 bg-black/80 backdrop-blur-3xl py-16 px-6 border-t border-white/5 text-center flex flex-col items-center rounded-t-[4rem]">
          <h2 className="text-3xl font-black text-primary mb-4 uppercase tracking-tighter italic">Full Heart Kitchen</h2>
          <div className="h-1 w-12 bg-white/10 mb-6 rounded-full"></div>
          <p className="max-w-md mx-auto mb-10 text-gray-400 font-medium leading-relaxed">Bringing the best flavors straight from our heart to your home.</p>
          <p className="text-[10px] uppercase font-black tracking-[0.4em] opacity-20">© 2026 Full Heart Kitchen. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
