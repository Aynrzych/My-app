import React from 'react'
import Anasayfa from '../assets/Anasayfa.png'
import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'


const Home = () => {
  const [categories, setCategories]=useState([]);
  const [urunler,setUrunler]=useState([]);

  const sablon = [
    { id: 1,
      title: 'YÜKSEK KALİTE',
      description: 'Ürünlerimimz yüksek kalite standartlarına uygun olarak üretilir ve titizlikle kontrol edilir.'
    },
    {id: 2,
      title: 'GÜVENİLİR HİZMET',
      description: 'Müşterilerimize en iyi hizmeti sunmak için çaba gösteriyoruz.'
    },
    {id: 3,
      title: 'ÜCRETSİZ KARGO',
      description: 'Ürünlerimiz için ücretsiz kargo hizmeti sunuyoruz.'
    },  
  ]
   useEffect(()=>{
    const getCategories= async()=>{
      try{
        const response = await axios.get("http://localhost:5000/api/categories");
        setCategories(response.data);
      }catch(err){
        console.error(err);
      }
    }; getCategories();
   }
   ,[]);
  

   useEffect(()=>{
    const getUrunler= async()=>{
      try{
        const response = await axios.get("http://localhost:5000/api/products/vitrin/");
        setUrunler(response.data);
      } catch(err){
        console.error(err);
      }
    }; getUrunler();
   },[]);
  return (
      <nav className='flex items-center justify-center flex-col gap-2'>
        <img src={Anasayfa}  width="500" height="500"
         className="w-full max-w-[1200px] h-auto object-cover rounded-lg shadow-lg" />
        
        <div className="flex flex-wrap justify-center gap-6 mt-10">
         {sablon.map((item) => (
          <div key={item.id} 
           className="bg-gray-100 group p-10 rounded-2xl w-80 text-center gap-2 mb-4">
            <h2 className="text-lg font-medium mb-4">{item.title}</h2>
            <p className='text-sm text-gray-950'>{item.description}</p>
          </div>
         ))}
        </div>
        
        <div className="w-full">
      <h1 className='text-2xl font-bold mt-10 mb-4 text-center'>KATEGORİLER</h1>
      <div className="flex flex-wrap justify-center gap-4 mt-10">
        {categories.map((category) => (
          <NavLink 
            to={`/product?category=${category.id}`} 
            key={category.id} 
            className="bg-gray-100 w-44 group p-10 rounded-2xl text-center hover:bg-gray-200 transition-all shadow-sm"
          >
            <h2 className="text-sm font-medium">{category.name}</h2>
          </NavLink>
        ))}
      </div>
    </div>
         
         <h1 className=' text-2xl font-bold mt-10 mb-4'>ÜRÜNLERİMİZ</h1>
        <div className="flex flex-wrap justify-center gap-2 mt-10">
         {urunler.map((urun) => (
          <NavLink 
          to= {`/Detail/${urun.id}`} 
          key={urun.id}
           className="group p-4 rounded-xl  veya w-[300px] block ,shadow-lg bg-gray-100 hover:bg-gray-200 transition-all">
            <div className=" w-full h-[300px] overflow-hidden rounded-lg bg-gray-200">  <img src={`http://localhost:5000${urun.image_url}`}
             
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />     
          </div>
          <div className ="mt-2 text-center">
            <h3 className = "text.sm font-medium">{urun.name}</h3>
            <p className="text-lg font-bold">{urun.price} TL</p>
            
            </div>
          </NavLink>))}   
          </div>  
          <NavLink to="/product" className="bg-black text-white p-3 rounded-lg">
            DAHA FAZLASI
         </NavLink>
      </nav>

      
  )
}

export default Home 