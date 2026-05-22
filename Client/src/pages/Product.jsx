import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import Sidebar from '../E-commerceLayout/sidebar';
import Swal from 'sweetalert2';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Product = () => {
  const { addToCart } = useContext(CartContext);
  const [urunler, setUrunler] = useState([]);
  const [categories, setCategories]= useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
    
  useEffect(()=>{
  const getCategories= async()=>{
   try{
    const response = await axios.get("http://localhost:5000/api/categories");
    setCategories(response.data);}
   catch(err){
    console.error(err);
  }
    };
    getCategories();
    },[]);
    
  useEffect(() => {
  const getUrunler = async () => {
   try { 
    const response = await axios.get("http://localhost:5000/api/products");
    setUrunler(response.data);
  }catch (err) {
    console.error(err);
    Swal.fire('Hata','Ürünler çekilirken bir hata oluştu.','error');
  }
 };
    getUrunler();
  },[]);

  const filtrelenmisUrunler=urunler.filter(urun=>selectedCategories.length===0? true: selectedCategories.includes(urun.category_id));
  

  return (
    <>
    <Sidebar category={categories}
       selectedCategories={selectedCategories}
       setSelectedCategories={setSelectedCategories} />
    <div className='font-bold text-left p-8 '>ÜRÜNLER

     
       
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filtrelenmisUrunler.map((urun) => (
          <div key={urun.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
            
            <div className="relative aspect-square overflow-hidden bg-gray-50">
              <img 
                src={`http://localhost:5000${urun.image_url}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                alt={urun.name}
              />
            </div>
            <div className="p-4 flex flex-col flex-grow text-center">
              <h3 className="text-sm font-semibold text-gray-800 line-clamp-1">{urun.name}</h3>
              <p className="text-lg font-bold text-green-700 mt-2">{urun.price} TL</p>
              <button
               onClick={()=> {
                 addToCart(urun);
                 Swal.fire('Başarılı', 'Ürün sepete eklendi', 'success');
               }
               }
             
              className="mt-4 w-full bg-gray-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
                Sepete Ekle
              </button>
            </div>
          </div> 

        ))}
        
      </div>
      
      </div>
      
   </>
  );
};

export default Product;