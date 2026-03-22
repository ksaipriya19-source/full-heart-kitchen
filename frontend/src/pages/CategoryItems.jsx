import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShoppingCart, Heart, Star, Plus, ShoppingBag } from 'lucide-react';

const CategoryItems = () => {
  const { categoryName } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5000/api/menu/category/${categoryName}`)
      .then(res => {
        setItems(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [categoryName]);

  const handleAddToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(i => i._id === item._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart!`);
  };

  const handleBuyNow = async (item) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/orders', {
        userId: user.id,
        items: [{ menuItem: item._id, quantity: 1, price: item.price }],
        totalPrice: item.price
      });
      alert('Order placed successfully!');
      navigate('/history');
    } catch (err) {
      console.error(err);
      alert('Failed to place order');
    }
  };

  if (loading) return <div className="full-bg-restaurant flex items-center justify-center"><div className="text-3xl font-black animate-pulse uppercase tracking-widest text-white">Preparing Menu...</div></div>;

  return (
    <div className="full-bg-restaurant">
      <div className="relative z-10 min-h-screen text-white font-sans selection:bg-primary selection:text-white pb-20">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-black px-8 py-4 flex items-center justify-between border-b border-gray-800 shadow-2xl">
          <button onClick={() => navigate('/')} className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-white"><ArrowLeft size={20} /> Menu</button>
          <h1 className="text-3xl font-extrabold text-primary uppercase tracking-tighter">{categoryName}</h1>
          <button onClick={() => navigate('/cart')} className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-white"><ShoppingCart size={20} /> Cart</button>
        </header>

        {/* Sub-items Grid - ROW WISE */}
        <section className="px-8 py-12 max-w-4xl mx-auto space-y-4">
          {items.map((item) => (
            <div key={item._id} className="content-card rounded-2xl overflow-hidden flex flex-row items-center hover:border-primary transition-all group border border-gray-800 p-4">
              {/* Image Section - Reduced Size */}
              <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 relative overflow-hidden bg-gray-900 rounded-xl ml-2 shadow-2xl border border-white/5">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" onError={(e) => {e.target.src='https://via.placeholder.com/100?text=Food'}} />
                <div className="absolute top-1 left-1 bg-primary text-white text-[6px] font-black px-1 py-0.5 rounded-full uppercase tracking-widest shadow-lg">{item.subCategory}</div>
              </div>

              {/* Content Section - Centered Vertically */}
              <div className="flex-1 px-6 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-lg font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors leading-tight">{item.name}</h3>
                    <div className="flex items-center gap-0.5 text-yellow-400 bg-yellow-400/10 px-1.5 py-0.5 rounded-lg">
                      <Star size={10} fill="currentColor" />
                      <span className="font-black text-[10px]">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-[10px] font-bold leading-relaxed uppercase tracking-tighter italic line-clamp-1">Clear, Fresh & Authentic Taste</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-xl font-black text-secondary tracking-tighter leading-none">₹{item.price}</span>
                    <span className="text-[7px] text-gray-600 uppercase font-black tracking-widest mt-1">Inc. taxes</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-gray-800 hover:bg-gray-700 text-white p-2.5 rounded-xl transition-all active:scale-95 border border-gray-700 group-hover:border-primary/50"
                      title="Add to Cart"
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      onClick={() => handleBuyNow(item)}
                      className="bg-primary hover:bg-red-600 text-white font-black py-2.5 px-5 rounded-xl text-[9px] uppercase tracking-widest transition-all active:scale-95 shadow-xl hover:shadow-primary/20 flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag size={12} /> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center content-card rounded-3xl border-dashed">
              <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center mb-8 animate-bounce"><ShoppingCart size={40} className="text-gray-500" /></div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 text-white">No Items Found</h2>
              <p className="text-gray-500 max-w-md mx-auto mb-12 font-medium">We're currently updating our secret recipes. Please check back in a few minutes!</p>
              <button onClick={() => navigate('/')} className="bg-primary hover:bg-red-600 text-white px-12 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl">Back to Menu</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default CategoryItems;
