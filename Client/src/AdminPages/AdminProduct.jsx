import React, { useRef, useState } from 'react'
import { X } from 'lucide-react';
import axios from 'axios';
import { useEffect } from 'react';
import Swal from 'sweetalert2';


const AdminProduct = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState([]);
  const[selectedCategoryId, setSelectedCategoryId] = useState('');
  const [categories, setCategories] = useState([]);
  const [name,setName] = useState('');
  const [description,setDescription]= useState('');
  const [price,setPrice]=useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const[image,setImage] = useState(null);
  
  
  const fetchCategories = async () => {
  try{  
    const response=await  axios.get("http://localhost:5000/api/categories",);  
     setCategories(response.data);  
  }catch (err) {
    console.error("Kategoriler yüklenemedi", err);  
  }};

  const addProduct = async() => {
  try{
   const token = localStorage.getItem("token");
   const response = await axios.get("http://localhost:5000/api/products",{
    headers: {
      'Authorization': `Bearer ${token}`
    }
    })
    setProduct(response.data);
    console.log(response.data);
  }catch(err){
    console.error(err.response);
    Swal.fire('Hata', 'Ürünler çekilirken bir hata oluştu.', 'error');
    }};
 
    useEffect(()=>{
    addProduct();
    fetchCategories();
 },[]);

  const handlesubmit = async(e) => {
    e.preventDefault();
  
  try{
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category_id', selectedCategoryId);
    if(image){
      formData.append('image', image);
    }

  const response= await axios.post("http://localhost:5000/api/products",formData,{
    headers: {
     'Authorization': `Bearer ${token}`,
     'Content-Type': 'multipart/form-data'
 }     
  });
    Swal.fire('Başarılı', 'Ürün başarıyla eklendi.', 'success');
    setName('');
    setDescription('');
    setIsOpen(false) ;
    setImage(null);
    setPrice('');
    addProduct();
  }catch(err){
    console.error(err);
    Swal.fire('Hata', 'Ürün eklenirken bir hata oluştu.', 'error');
  }}
   const handleDelete = async(id) => {
   if (window.confirm("Bu kategoriyi silmek istediğinize emin misiniz?")) {
   try {
    const token = localStorage.getItem("token");
   await axios.delete ("http://localhost:5000/api/products/" + id, {
    headers: {
    Authorization: `Bearer ${token}`
 }});
  Swal.fire('Silindi', 'Ürün başarıyla silindi.', 'success');
  addProduct();
  }catch(err)
  {
  console.error(err);
  Swal.fire('Hata', 'Ürün silinirken bir hata oluştu.', 'error');} }
  }
  const handleEdit= async(e) =>{
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category_id', selectedCategoryId);
    if(image){
       formData.append('image', image);
   }
      
   if(window.confirm("Bu kategoriyi düzenlemek istedğinize misiniz?")){
  try{
    const token = localStorage.getItem("token");  
    const response=await  axios.put("http://localhost:5000/api/products/" + editId,formData,{
     headers: {
     Authorization: `Bearer ${token}` }}
    );
    Swal.fire('Güncellendi', 'Ürün başarıyla güncellendi.', 'success');
    setName('');
    setDescription('');
    setPrice('');
    setImage(null);
    setIsEditing(false);
    addProduct();
  }catch(err){
    console.error(err);
    Swal.fire('Hata', 'Ürün güncellenirken bir hata oluştu.','error');
  }
  } }

  return (
  <>
    <div className='w-full'>
      <h1 className='text-2xl font-bold mb-6 '>ÜRÜNLER</h1>
      <button className=' bg-green-600  text-white p-2 rounded-md w-40    ,justify-end' onClick={()=>{setName('');setDescription('');setPrice('');setSelectedCategoryId('');setIsOpen(true)}}>YENİ ÜRÜN EKLE</button> 
      <div className='flex flex-col justify-center  gap-4 mt-4 items-center'/>
         
      <table className='w-full  border-collapse border border-gray-100'>
        <thead className='bg-gray-100'>
          <tr>
            <th className='border border-gray-300 p-2 text-left'>id</th>
            <th className='border border-gray-300 p-2 text-left'> Ürün ismi</th>
            <th className='border border-gray-300 p-2 text-left ' >Kategori</th>
            <th className='border border-gray-300 p-2 text-left'>Fiyat</th>
            <th className='border border-gray-300 p-2 text-left'>Açıklama</th>
            <th className='border border-gray-300 p-2 text-left'>Durum</th>
          </tr> 
        </thead>
        <tbody>
          {
            product.map((item)=>(
            <tr key={item.id} className="hover:bg-gray-50">
              <td className='border border-gray-300 p-2'>{item.id}</td>
              <td className='border border-gray-300 p-2'>{item.name}</td>
              <td className='border border-gray-300 p-2'>{item.category_name}</td>
              <td className='border border-gray-300 p-2'>{item.price}</td>
              <td className='border border-gray-300 p-2'>{item.description}</td>
              <td className='border border-gray-300 p-2'>{item.durum}
              <div className="flex justify-center gap-3">
                <button 
                 onClick={() => {
                  setIsEditing(true);
                  setEditId(item.id);
                   setName(item.name); 
                   setDescription(item.description); 
                   setPrice(item.price); 
                   setSelectedCategoryId(item.category_id);
                   }} 
                 className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 ,"
                >
                 Düzenle
                </button>
                <button 
                 onClick={() => handleDelete(item.id)} 
                 className="text-red-600 hover:text-red-800 font-medium flex items-center gap-1 , underline"
                >
                 Sil
               </button>
              </div></td>
            </tr>
            ))
          }
        </tbody>
      </table>
      </div>

       {isOpen &&(
      <div className='fixed inset-0 flex w-screen items-center justify-center p-4'>
      <div onClick={()=>setIsOpen(false)} className=''></div>
       <div className='relative bg-gray-100 p-8 rounded-lg shadow-2xl w-full max-w-md z-10'> <button className=' flex justify-end w-full' type='button' onClick={()=>setIsOpen(false)}>
          <X className='text-gray-500 '/>
        </button>
        <h2 className='text-black font-medium gap-2  '>Yeni Ürün Ekle </h2>
       <br></br>
      
      <form onSubmit={handlesubmit} className='flex flex-col gap-6 '>
        <label className='text-left font-small text-gray-500'>Ürün İsmi</label> 
        <input  className=' h-8 w-48  rounded-lg ' type='text'
        placeholder=' Kolye' value={name} onChange={(e) => setName(e.target.value)}></input>

       <label className='text-left font-small text-gray-500'>Kategori Seçin</label>
        <select 
        className='h-10 w-56 rounded-lg border border-gray-300 p-2'
        value={selectedCategoryId}
        onChange={(e) => setSelectedCategoryId(e.target.value)}
        required
        >
        <option value="">Bir kategori seçiniz...</option>
         {categories.map((cat) => (
        <option key={cat.id} value={cat.id}>
         {cat.name}
       </option>
       ))}
       </select>
         
         <label className='text-left font-small text-gray-500'>Fiyat</label>
        <input className=' h-8 w-48  rounded-lg 'type='text' value={price} onChange={(e) => setPrice(e.target.value)}></input>
        <label className='text-left font-small text-gray-500'>Ürün Görseli</label>

        <input 
          type='file' 
          accept="image/*" 
          onChange={(e) => setImage(e.target.files[0])} 
          className='block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100'
        />
           {image && <p className="text-xs text-green-600 font-medium">Seçilen: {image.name}</p>}
       
        <label className='text-left font-small text-gray-500'>Ürün Açıklaması</label>
        <input className=' h-20 w-56  rounded-lg 'type='text' value={description} onChange={(e) => setDescription(e.target.value)}></input>

        
      
      <div className='flex justify-end gap-2'>
        <button type='submit ' onClick={()=>setIsOpen(true)} className='bg-green-500  text-gray-50 rounded-lg w-48 h-8'>DEĞİŞİKLİKLERİ KAYDET</button>
      <button type='button ' onClick={()=>setIsOpen(false)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>VAZGEÇ</button>
        </div>
      </form>
    </div>
  </div>)}
      {isEditing&&(
        <div className='fixed inset-0 flex w-screen items-center justify-center p-4'>
          <div onClick={()=>setIsEditing(false)} className=''></div>
          <div className='relative bg-gray-100 p-8 rounded-lg shadow-2xl w-full max-w-md z-10'> 
            <button className='  flex justify-end w-full' type='button' onClick={()=>setIsEditing(false)}>
              <X className='text-gray-500 '/>
            </button>
            <h2 className='text-black font-medium gap-2  '>Ürün Düzenle </h2>
            <br></br>
            <form onSubmit={handleEdit} className='flex flex-col gap-6 '>
              <label className='text-left font-small text-gray-500'>Ürün İsmi</label> 
              <input  className=' h-8 w-48  rounded-lg ' type='text'
              placeholder=' Kolye' value={name} onChange={(e) => setName(e.target.value)}></input>
              <label className='text-left font-small text-gray-500'>Kategori Seçin</label>
              <select 
              className='h-10 w-56 rounded-lg border border-gray-300 p-2'
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
              required
              >
              <option value="" >Bir kategori seçiniz...</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
              <label className='text-left font-small text-gray-500'>Fiyat</label>
              <input className=' h-8 w-48  rounded-lg 'type='text' value={price} onChange={(e) => setPrice(e.target.value)}></input>
        <label className='text-left font-small text-gray-500'>Ürün Görseli</label>
             <input 
              type='file' 
              accept="image/*" 
              onChange={(e) => setImage(e.target.files[0])} 
              className='block w-full text-sm text-gray-500 file:mr-4 file:py-2  file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100'
            />
              <label className='text-left font-small text-gray-500'>Ürün Açıklaması</label>
              <input className=' h-20 w-56  rounded-lg 'type='text' value={description} onChange={(e) => setDescription(e.target.value)}></input> 
              
            <div className='flex justify-end gap-2'>
              <button type='submit ' onClick={()=>setIsEditing(true)} className='bg-green-500  text-gray-50 rounded-lg w-48 h-8'>DEĞİŞİKLİKLERİ KAYDET</button>
              <button type='button ' onClick={()=>setIsEditing(false)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>VAZGEÇ</button>
            </div>
              </form>
          
  
      </div>
      </div> )}
   </> 
 ) 
}

export default AdminProduct