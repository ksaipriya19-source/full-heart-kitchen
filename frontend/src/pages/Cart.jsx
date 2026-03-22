import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Trash2, ShoppingBag, CreditCard, ShieldCheck } from 'lucide-react';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotalPrice(total);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter(item => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    const total = updatedCart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotalPrice(total);
  };

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (cartItems.length === 0) return;

    try {
      await axios.post('http://localhost:5000/api/orders', {
        userId: user.id,
        items: cartItems.map(item => ({ menuItem: item._id, quantity: item.quantity, price: item.price })),
        totalPrice: totalPrice
      });
      alert('Order placed successfully!');
      localStorage.removeItem('cart');
      navigate('/history');
    } catch (err) {
      console.error(err);
      alert('Failed to place order');
    }
  };

  return (
    <div className="full-bg-restaurant">
      <div className="relative z-10 min-h-screen text-white font-sans selection:bg-primary selection:text-white pb-20">
        <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl px-8 py-4 flex items-center justify-between border-b border-white/10 shadow-2xl">
          <button onClick={() => navigate('/')} className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-shadow"><ArrowLeft size={20} /> Menu</button>
          <h1 className="text-3xl font-extrabold text-primary uppercase tracking-tighter text-shadow">My Cart</h1>
          <div className="w-20"></div>
        </header>

        <section className="px-8 py-12 max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item._id} className="glass-morphism rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8 group hover:bg-white/5 transition-all border border-white/5">
                  <div className="w-32 h-32 rounded-2xl bg-cover bg-center shadow-2xl border border-white/10 group-hover:scale-105 transition-transform" style={{ backgroundImage: `url(${item.imageUrl})` }}></div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-1 italic">{item.category} • {item.subCategory}</p>
                    <div className="flex items-center justify-center md:justify-start gap-4 mt-4">
                      <span className="bg-black/40 px-4 py-1 rounded-full text-xs font-black text-gray-300 border border-white/5 uppercase">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center md:items-end gap-2">
                    <p className="text-3xl font-black text-secondary tracking-tighter">₹{item.price * item.quantity}</p>
                    <button onClick={() => handleRemove(item._id)} className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-2 uppercase text-[10px] font-black tracking-widest px-4 py-2 hover:bg-red-500/10 rounded-full border border-transparent hover:border-red-500/20"><Trash2 size={14} /> Remove</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-32 text-center glass-morphism rounded-3xl border-dashed">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8 animate-bounce"><ShoppingBag size={40} className="text-gray-500" /></div>
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 text-shadow">Cart is Empty</h2>
                <p className="text-gray-400 max-w-md mx-auto mb-12 font-medium italic">Hungry? Your cart is waiting for some delicious items!</p>
                <button onClick={() => navigate('/')} className="bg-primary hover:bg-red-600 text-white px-12 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl">Find Food</button>
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="w-full lg:w-[400px]">
              <div className="glass-morphism-dark rounded-[2.5rem] p-10 sticky top-32 border border-white/10 shadow-2xl">
                <h3 className="text-2xl font-black uppercase tracking-tight mb-8 border-b border-white/10 pb-6 flex items-center gap-3"><CreditCard size={24} className="text-primary" /> Checkout</h3>
                <div className="space-y-6">
                  <div className="flex justify-between text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">
                    <span>Subtotal</span>
                    <span className="text-white">₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">
                    <span>Delivery</span>
                    <span className="text-green-500">FREE</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-white/10 pt-8 mt-8">
                    <span className="text-xl font-black uppercase tracking-tight">Total</span>
                    <span className="text-5xl font-black text-secondary tracking-tighter">₹{totalPrice}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="w-full mt-12 bg-primary hover:bg-red-600 text-white py-6 rounded-[1.5rem] font-black uppercase tracking-widest transition-all active:scale-95 shadow-xl hover:shadow-primary/30 flex items-center justify-center gap-4 group"
                >
                  Confirm Order <ArrowLeft size={20} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <div className="mt-8 flex items-center justify-center gap-2 text-gray-500">
                  <ShieldCheck size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Secure Checkout</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Cart;
