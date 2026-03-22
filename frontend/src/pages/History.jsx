import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, CheckCircle, ShoppingBag } from 'lucide-react';

const History = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    axios.get(`http://localhost:5000/api/orders/history/${user.id}`)
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user?.id]);

  if (loading) return <div className="full-bg-restaurant flex items-center justify-center text-2xl font-black uppercase animate-pulse text-white">Loading History...</div>;

  return (
    <div className="full-bg-restaurant">
      <div className="relative z-10 min-h-screen text-white font-sans selection:bg-primary selection:text-white pb-20">
        <header className="sticky top-0 z-50 bg-black px-8 py-4 flex items-center justify-between border-b border-gray-800 shadow-2xl">
          <button onClick={() => navigate('/')} className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-white"><ArrowLeft size={20} /> Menu</button>
          <h1 className="text-3xl font-extrabold text-primary uppercase tracking-tighter">Order History</h1>
          <div className="w-20"></div>
        </header>

        <section className="px-8 py-12 max-w-4xl mx-auto space-y-8">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div key={order._id} className="content-card rounded-3xl overflow-hidden shadow-2xl border border-gray-800 transition-all hover:border-primary">
                <div className="p-6 border-b border-gray-800 bg-black/40 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><Clock size={20} /></div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Ordered On</p>
                      <p className="text-sm font-black text-white">{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Total Amount</p>
                      <p className="text-lg font-black text-secondary">₹{order.totalPrice}</p>
                    </div>
                    <div className="flex items-center gap-2 bg-green-500/10 px-4 py-1.5 rounded-full text-green-500 font-black uppercase tracking-widest text-[10px] border border-green-500/20">
                      <CheckCircle size={14} /> {order.status}
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between group bg-gray-900/50 p-3 rounded-2xl border border-gray-800">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl overflow-hidden border border-gray-800 shadow-lg">
                          <img src={item.menuItem.imageUrl} alt={item.menuItem.name} className="food-img" onError={(e) => {e.target.src='https://via.placeholder.com/150?text=Food'}} />
                        </div>
                        <div>
                          <h4 className="text-md font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors">{item.menuItem.name}</h4>
                          <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-0.5">Quantity: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="text-md font-black text-secondary">₹{item.price}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-black/20 flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-widest italic">
                  <MapPin size={12} className="text-primary" /> Delivered to: Your Heart
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center content-card rounded-3xl border-dashed">
              <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center mb-8 animate-bounce"><ShoppingBag size={40} className="text-gray-500" /></div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 text-white">No Orders Yet</h2>
              <p className="text-gray-500 max-w-md mx-auto mb-12 font-medium italic">Your journey with Full Heart Kitchen starts here. Place your first order today!</p>
              <button onClick={() => navigate('/')} className="bg-primary hover:bg-red-600 text-white px-12 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl">Start Ordering</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default History;
