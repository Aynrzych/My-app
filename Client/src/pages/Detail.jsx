import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Swal from 'sweetalert2';


const Detail = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [vitrinProducts, setVitrinProducts] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/products`);
        const urun = response.data.find((u) => u.id === Number(id));
        setSelectedProduct(urun);
      } catch (err) {   
        console.error("Veri çekme hatası:", err);
      }
    };
    getProduct();
  }, [id]);

  useEffect(() => {
  const vitrinUrunler = async () => {

      try {
        const response = await axios.get(
          `http://localhost:5000/api/products/benzer?cat=${selectedProduct.category_id}&current=${id}`
        );
        setVitrinProducts(response.data);
      } catch (err) {
        console.error("Benzer ürünler çekilirken hata:", err);
      }
    
  };
  vitrinUrunler();
  }, [selectedProduct, id]); 

  return (
    <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row gap-10 items-start">
      
      <div className="w-full md:w-1/2">
        <div className="overflow-hidden rounded-xl bg-gray-100 shadow-lg">
          <img
            src={`http://localhost:5000${selectedProduct?.image_url}`}
            alt={selectedProduct?.name}
            className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="flex flex-col justify-start gap-4 mt-8 border-t pt-6">
          <p className="font-bold text-xl text-gray-900 p-6">ÜRÜN AÇIKLAMASI</p>
          <p className="text-gray-600 leading-relaxed text-lg text-left italic">
            {selectedProduct?.description || "Bu ürün hakkında detaylı açıklama bulunmamaktadır."}
          </p>
        </div>
        <p className="font-bold text-left p-8">BU ÜRÜNLERİ DE BEĞENEBİLİRSİNİZ </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full ">
          {vitrinProducts.map((urun) => (
          <NavLink 
          to= {`/Detail/${urun.id}`} 
          key={urun.id}
            className="group p-4 rounded-xl  w-full block ,shadow-lg bg-gray-100 hover:bg-gray-200 transition-all">
            <div className=" overflow-hidden rounded-xl bg-gray-100 shadow-lg">  <img src={`http://localhost:5000${urun.image_url}`} 
              
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />     
          </div>
          <div className ="mt-2 text-center">
            <h3 className = "text-sm font-medium">{urun.name}</h3>
            <p className="text-lg font-bold">{urun.price} TL</p>
            
            </div>
          </NavLink>))}   
          </div>
      </div>

      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            {selectedProduct?.name}
          </h1>
          <p className="text-2xl text-green-600 font-semibold mb-4">
            {selectedProduct?.price} TL
          </p>

          <div className="bg-blue-50 p-4 rounded-lg text-sm text-gray-700 leading-relaxed">
            <p><strong>MetaQuartz Aksesuar</strong> tarafından gönderilecektir.</p>
            <p className="mt-2 text-xs text-gray-500">
              Kampanya fiyatından satılmak üzere 100 adetten fazla stok sunulmuştur.
              İncelemiş olduğunuz ürünün satış fiyatını satıcı belirlemektedir.
              Bu üründen en fazla 10 adet sipariş verilebilir. 15 gün içinde ücretsiz iade.
            </p>
            <p className="mt-2 font-mono text-[10px]">Barkod: Timelles-kristal12345</p>
          </div>
        </div>

        <div className="flex gap-4 mt-auto">
          <NavLink to="/Cart" className="flex-1">
            <button 
            onClick ={()=>{
               addToCart(selectedProduct);
             }}className="w-full bg-gray-900 text-white py-4 rounded-lg font-bold hover:bg-black transition-all shadow-md">
              ŞİMDİ AL
            </button>
          </NavLink>
            <button
             onClick ={()=>{
               addToCart(selectedProduct);
               Swal.fire('Başarılı', 'Ürün sepete eklendi', 'success');
             }}        
             className="w-full border-2 border-gray-900 text-gray-900 py-4 rounded-lg font-bold hover:bg-gray-900 hover:text-white transition-all flex-1">
              SEPETE EKLE
            </button>
       
        </div>
      </div>

    </div>
  );
};

export default Detail;