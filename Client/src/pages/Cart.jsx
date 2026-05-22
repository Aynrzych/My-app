import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Plus, Minus, ShoppingBag, X, MapPin } from 'lucide-react';
import Swal from 'sweetalert2';

const Cart = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { cart, updateQuantity } = useContext(CartContext);
  
  const [addressData, setAddressData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    title: 'Ev Adresi',
    city: '',
    district: '',
    neighborhood: '',
    full_address: ''
  });

  const toplamTutar = cart.reduce(
    (toplam, urun) => toplam + Number(urun.price) * urun.quantity, 
    0
  );

  const handleCheckout = () => {
    setIsModalOpen(true);
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
  
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanEmail = addressData.email.trim();

    const cleanPhone = addressData.phone.replace(/\D/g, '');

    if (!emailRegex.test(cleanEmail)) {
      return Swal.fire("Hata", "Lütfen geçerli bir e-posta adresi giriniz.", "error");
    }

    if (cleanPhone.length < 10) {
      return Swal.fire("Hata", "Lütfen geçerli bir telefon numarası giriniz (En az 10 hane).", "error");
    }

    if (addressData.full_address.trim().length < 10) {
      return Swal.fire("Hata", "Lütfen daha detaylı bir adres giriniz.", "error");
    }

    const orderDetails = {
      cart,
      addressData: {
        ...addressData,
        email: cleanEmail,
        phone: cleanPhone,
        firstName: addressData.firstName.trim(),
        lastName: addressData.lastName.trim(),
        city: addressData.city.trim(),
        district: addressData.district.trim(),
        full_address: addressData.full_address.trim()
      },
      totalPrice: toplamTutar,
      userId: localStorage.getItem("userId")
    };

    sessionStorage.setItem("pendingOrder", JSON.stringify(orderDetails));

    Swal.fire( 'Bilgiler kaydedildi!', "Ödeme sayfasına yönlendiriliyorsunuz...", "success");

    setTimeout(() => {
      navigate("/payment");
    }, 1200);
  };

  return (
    <div className="container mx-auto p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">
        <ShoppingBag className="text-green-600" /> Sepetim
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-gray-300">
          <p className="text-gray-400 text-xl">Sepetiniz şu an boş.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Ürün Listesi */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <img 
                  src={`http://localhost:5000${item.image_url}`} 
                  alt={item.name} 
                  className="w-24 h-24 object-cover rounded-xl bg-gray-50"
                />
                <div className="flex-grow">
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-green-600 font-bold">{item.price} TL</p>
                </div>

                <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-full border">
                  <button onClick={() => updateQuantity(item.id, -1)} className="text-red-500 hover:scale-110 transition-transform"><Minus size={18} /></button>
                  <span className="font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="text-green-600 hover:scale-110 transition-transform"><Plus size={18} /></button>
                </div>

                <div className="text-right min-w-[100px]">
                  <p className="font-bold">{(item.price * item.quantity).toFixed(2)} TL</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-3xl h-fit border shadow-sm sticky top-6">
            <h2 className="text-xl font-bold mb-6 border-b pb-4">Sipariş Özeti</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Toplam Ürün:</span>
                <span className="font-bold">{cart.reduce((t, i) => t + i.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4 border-t">
                <span>Genel Toplam:</span>
                <span className="text-green-700">{toplamTutar.toFixed(2)} TL</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout} 
              className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-green-600 transition-all shadow-lg active:scale-95"
            >
              Sepeti Onayla
            </button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999] p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[30px] w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]">
            
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2"><MapPin className="text-blue-500"/> Teslimat Bilgileri</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={20}/></button>
            </div>

            <form id="addressForm" onSubmit={handleProceedToPayment} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Ad" required className="p-3 bg-gray-50 border rounded-xl outline-none focus:border-blue-500 transition-all"
                  onChange={(e) => setAddressData({...addressData, firstName: e.target.value})} />
                <input type="text" placeholder="Soyad" required className="p-3 bg-gray-50 border rounded-xl outline-none focus:border-blue-500 transition-all"
                  onChange={(e) => setAddressData({...addressData, lastName: e.target.value})} />
              </div>
              <input type="email" placeholder="E-posta" required className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:border-blue-500 transition-all"
                onChange={(e) => setAddressData({...addressData, email: e.target.value})} />
              <input type="tel" placeholder="Telefon (05xx...)" required className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:border-blue-500 transition-all"
                onChange={(e) => setAddressData({...addressData, phone: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="İl" required className="p-3 bg-gray-50 border rounded-xl outline-none focus:border-blue-500 transition-all"
                  onChange={(e) => setAddressData({...addressData, city: e.target.value})} />
                <input type="text" placeholder="İlçe" required className="p-3 bg-gray-50 border rounded-xl outline-none focus:border-blue-500 transition-all"
                  onChange={(e) =>{ setAddressData({...addressData, district: e.target.value})}} />
              </div>
              <textarea placeholder="Tam Adres (Sokak, Bina No, Daire No)" required className="w-full p-3 bg-gray-50 border rounded-xl h-24 resize-none outline-none focus:border-blue-500 transition-all"
                onChange={(e) => setAddressData({...addressData, full_address: e.target.value})}></textarea>
            </form>

            <div className="p-6 border-t bg-gray-50 rounded-b-[30px]">
              <button 
                form="addressForm" 
                type="submit" 
                className="w-full bg-green-500 text-white py-4 rounded-xl font-bold hover:bg-green-600 shadow-md transition-all active:scale-95"
              >
                Bilgileri Kaydet ve Ödemeye Geç
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;