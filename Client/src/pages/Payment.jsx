import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { CreditCard, ShieldCheck, Lock } from 'lucide-react';

const Payment = () => {
  const navigate = useNavigate();
  const [orderInfo, setOrderInfo] = useState(null); 
  
  const [paymentCard, setpaymentCard] = useState({
    cardHolderName: '',
    cardNumber: '',
    expireMonth: '',
    expireYear: '',
    cvc: ''
  });

  useEffect(() => {
    const savedOrder = sessionStorage.getItem("pendingOrder");
    if (!savedOrder) {
      Swal.fire("Hata", "Sipariş bilgileri bulunamadı!", "error");
      navigate("/cart"); 
      return;
    }
    setOrderInfo(JSON.parse(savedOrder));
  }, [navigate]);

  const handlePayment = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/order/payment", {
        paymentCard: paymentCard,      // Kart bilgileri
        cart: orderInfo.cart,        // Sepetteki ürünler
        addressData: orderInfo.addressData, // Teslimat adresi
        totalPrice: orderInfo.totalPrice,   // Toplam tutar
        userId: orderInfo.userId     // Kullanıcı ID
      });

      if (response.data.status === "success") {
        await Swal.fire({
          title: "Ödeme Başarılı!",
          text: "Siparişiniz veri tabanına kaydedildi ve ödemeniz alındı.",
          icon: "success"
        });
        
        sessionStorage.removeItem("pendingOrder"); 
        navigate("/"); 
      } else {
        Swal.fire("Ödeme Hatası", response.data.errorMessage, "error");
      }
    } catch (err) {
      console.error("Ödeme hatası:", err);
      Swal.fire("Hata", "Ödeme işlemi sırasında bir sorun oluştu.", "error");
    }
  };
if (!orderInfo) {
  return <div className="text-center mt-20 font-bold">Sipariş bilgileri yükleniyor...</div>;
}
  return (
    <div className="max-w-xl mx-auto mt-10 p-10 bg-white rounded-[40px] shadow-2xl border border-gray-100">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black text-gray-800">Ödeme Bilgileri</h2>
        <div className="flex gap-2">
            <ShieldCheck className="text-green-500" />
            <Lock className="text-gray-400" size={20} />
        </div>
      </div>

      {/* Özet Alanı */}
      <div className="bg-gray-50 p-5 rounded-2xl mb-8 border border-dashed border-gray-200">
        <p className="text-sm text-gray-500">Ödenecek Tutar:</p>
        <p className="text-2xl font-black text-black">{orderInfo.totalPrice.toFixed(2)} TL</p>
      </div>
      
      <form onSubmit={handlePayment} className="space-y-5">
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 ml-1">KART SAHİBİ</label>
          <input 
            type="text" required placeholder="Ad Soyad" 
            className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all"
            onChange={(e) => setpaymentCard({...paymentCard, cardHolderName: e.target.value})}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 ml-1">KART NUMARASI</label>
          <div className="relative">
            <CreditCard className="absolute left-4 top-4 text-gray-300" size={20} />
            <input 
              type="text" required placeholder="0000 0000 0000 0000" maxLength="16"
              className="w-full pl-12 p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all"
              onChange={(e) => setpaymentCard({...paymentCard, cardNumber: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 ml-1">AY</label>
            <input 
              type="text" required placeholder="MM" maxLength="2"
              className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all text-center font-bold"
              onChange={(e) => setpaymentCard({...paymentCard, expireMonth: e.target.value})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 ml-1">YIL</label>
            <input 
              type="text" required placeholder="YYYY" maxLength="4"
              className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all text-center font-bold"
              onChange={(e) => setpaymentCard({...paymentCard, expireYear: e.target.value})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 ml-1">CVC</label>
            <input 
              type="text" required placeholder="CVC" maxLength="3"
              className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all text-center font-bold"
              onChange={(e) => setpaymentCard({...paymentCard, cvc: e.target.value})}
            />
          </div>
        </div>

        <button 
          type="submit" 
          className={`w-full py-5 rounded-2xl font-black text-black text-lg transition-all  bg-gray-200`}
        >Ödemeyi Tamamla
        </button>
      </form>

      <p className="text-center text-xs text-gray-400 mt-6 flex items-center justify-center gap-1">
        <Lock size={12} /> iyzico altyapısı ile güvendesiniz.
      </p>
    </div>
  );
};

export default Payment;