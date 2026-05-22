import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Mail, MapPin, Package, Phone, Hash, CreditCard } from 'lucide-react';

const Profile = () => {
  const [data, setData] = useState([]);
  const userId = localStorage.getItem("userId");
  const [userName,setuserName]= useState(localStorage.getItem("userName"));
  

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/order/my-orders/${userId}`);
        setData(res.data);
      } catch (err) {
        console.error("DB Veri Hatası:", err);
      }
      
    };
    if (userId) fetchProfileData();
  }, [userId]);

  const profileInfo = data.length > 0 ? data[0] : null;

  return (
    <div className="container mx-auto p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-10">
        
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 bg-gradient-to-tr bg-gray-200  from-green-400 to-blue-500 text-white rounded-lg flex items-center justify-center shadow-xl rotate-3">
            <User size={48} />
          </div>
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-3xl font-black text-gray-800 tracking-tight italic">
               {profileInfo?.first_name ? `${userName} ` : "Profil Bilgileri"}
            </h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3 text-gray-500 font-medium">
              <span className="flex items-center gap-1"><Mail size={16}/> {profileInfo?.account_email}</span>
              <span className="text-gray-300">|</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between border-b pb-4">
            <h2 className="text-2xl font-bold flex items-center gap-3 text-gray-800">
              <Package className="text-blue-600" /> Sipariş Detaylarım
            </h2>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase">
              Toplam {data[0]?.order_id ? data.length : 0} Sipariş
            </span>
          </div>

          {(!data.length || !data[0].order_id) ? (
            <div className="bg-white p-20 rounded-[2rem] text-center border-2 border-dashed border-gray-200">
              <p className="text-gray-400 text-lg font-medium">Henüz bir alışveriş yapmadınız.</p>
            </div>
          ) : (
            data.map((order) => (
              <div key={order.order_id} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden hover:border-blue-200 transition-colors">
                
                <div className="px-8 py-4 bg-gray-50 flex justify-between items-center border-b border-gray-100">
                  <div className="flex items-center gap-4 text-sm font-bold text-gray-400 uppercase tracking-tighter">
                     Sipariş {order.order_id} 
                     <span className="text-gray-200">/</span> 
                     {new Date(order.created_at).toLocaleDateString('tr-TR')}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-black text-green-600 uppercase">{order.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  <div className="lg:col-span-7 p-8">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-6">Satın Alınan Ürünler</p>
                    <div className="space-y-4">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between items-center group">
                          <div className="flex items-center gap-4">
                           
                            <span className="font-bold text-gray-700">{item.name}</span>
                          </div>
                          <span className="font-black text-gray-900">{(item.price * item.qty).toFixed(2)} TL</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-6 border-t flex justify-between items-end">
                       <span className="text-sm font-bold text-gray-400 uppercase">Genel Toplam</span>
                       <span className="text-3xl font-black text-black leading-none">{order.total_price} TL</span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-8 bg-blue-50/30 border-l border-gray-50">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-6">Teslim Edilen Adres</p>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-black">
                          <MapPin size={24} />
                        </div>
                        <div>
                          <p className="font-black text-gray-800 leading-tight">{order.first_name} {order.last_name}</p>
                          <div className="flex items-center gap-1 text-gray-500 text-sm font-medium mt-1">
                            <Phone size={14}/> {order.phone}
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/60 p-4 rounded-2xl border border-blue-100/50">
                        <p className="text-sm text-gray-600 leading-relaxed italic">
                          "{order.full_address}"
                        </p>
                        <p className="text-xs font-black text-blue-800 mt-2 uppercase tracking-wide">
                          {order.district} / {order.city}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;