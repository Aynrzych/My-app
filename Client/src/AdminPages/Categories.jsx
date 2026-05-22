import React, { useEffect } from 'react'
import{useState} from 'react'
import { X } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';

const Categories = () =>{ 
  const [isOpen, setIsOpen] = useState(false);
  const [name,setName] = useState('');
  const [categories, setCategories] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const addCategories = async () => {
  try{
    const token = localStorage.getItem("token");
    
    const response=await  axios.get("http://localhost:5000/api/categories",
      {headers: {
        Authorization: `Bearer ${token}`
      }}
    );
     setCategories(response.data);
    console.log(response.data);
    
    

  }catch(err){
    console.error(err.response);
    Swal.fire('Hata', 'Kategoriler çekilrken bir hata oluştu.', 'error');
  }};
  useEffect(()=>{
    addCategories();
  },[]);
  
  const handlesubmit = async(e)=>{
    e.preventDefault();
  
  try{
    const token = localStorage.getItem("token");
    
    const response=await  axios.post("http://localhost:5000/api/categories",
      {name},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    Swal.fire('Başarılı', 'Kategori başarıyla eklendi.', 'success');
    setName('');
    setIsOpen(false);
    addCategories(); 

  }catch(err){
    console.error(err);
    Swal.fire('Hata', 'Kategori eklenirken bir hata oluştu.', 'error');

  }
  }
  const handleDelete = async(id) => {
    if (window.confirm("Bu kategoriyi silmek istediğinize emin misiniz?")) {
      try {
        const token = localStorage.getItem("token");
        
        await axios.delete ("http://localhost:5000/api/categories/" + id, {
          headers: {
            Authorization: `Bearer ${token}`
          }});
          Swal.fire('Silindi', 'Kategori başarıyla silindi.', 'success');
          addCategories();
          }catch(err){
            console.error(err);
            Swal.fire('Hata', 'Kategori silinirken bir hata oluştu.', 'error');

          }

          }
        }
    const handleEdit= async(e) =>{
      e.preventDefault();
      if(window.confirm("Bu kategoriyi düzenlemek istedğinize misiniz?")){
        try{
    const token = localStorage.getItem("token");
    
    const response=await  axios.put("http://localhost:5000/api/categories/" + editId,
      {name},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }}
    );
Swal.fire('Güncellendi', 'Kategori başarıyla güncellendi.', 'success');
        setName('');
        setIsEditing(false);
        addCategories();
      }catch(err){
        console.error(err);
        Swal.fire('Hata', 'Kategori güncellenirken bir hata oluştu.', 'error');
    }
  }
   
    }
  return (
  <>
    <div className='w-full'>
      <h1 className='text-2xl font-bold mb-6 '>KATEGORİLER</h1>
      <button className=' bg-green-600  text-white p-2 rounded-md w-52    ,justify-end' onClick={()=>{setName('');setIsOpen(true)}}>YENİ KATEGORİ EKLE</button> 
      <div className='flex flex-col justify-center  gap-4 mt-4 items-center'/>
         
      <table className='w-full  border-collapse border border-gray-100'>
        <thead className='bg-gray-100'>
          <tr>
            <th className='border border-gray-300 p-2 text-left'>id</th>
            <th className='border border-gray-300 p-2 text-left ' >Kategori</th>
            <th className='border border-gray-300 p-2 text-left'>Durum</th>
          </tr> 
        </thead>
        <tbody>
          {
            categories.map((item)=>(
            <tr key={item.id} className="hover:bg-gray-50">
              <td className='border border-gray-300 p-2'>{item.id}</td>
              <td className='border border-gray-300 p-2'>{item.name}</td>
              <td className='border border-gray-300 p-2'>{item.durum}
              <div className="flex justify-center gap-3">
                <button 
                 onClick={() => {
                  setIsEditing(true);
                  setEditId(item.id);
                   setName(item.name); }} 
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
       <div className='relative bg-gray-100 p-8 rounded-lg shadow-2xl w-full max-w-md z-10'> <button type='button'className=' flex justify-end w-full'  onClick={()=>setIsOpen(false)}>
          <X className='text-gray-500 '/>
        </button>
        <h2 className='text-black font-medium gap-2  '>Yeni Kategori Ekle </h2>
       <br></br>

      <form onSubmit={handlesubmit} className='flex flex-col gap-6 '>
        <label className='text-left font-small text-gray-500'>Kategori İsmi:</label>
        <input  className=' h-8 w-48  rounded-lg '  type='text'
        placeholder=' Elektronik' value={name}
            onChange={(e) => setName(e.target.value)}/>
        

      <div className=
      'flex justify-end gap-2'>
        <button type='submit ' onClick={()=>setIsOpen(true)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>KAYDET</button>
      <button type='button ' onClick={()=>setIsOpen(false)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>VAZGEÇ</button>
        </div>
      </form>
  </div>
</div>)}
      {isEditing&&(
        <div className='fixed inset-0 flex w-screen items-center justify-center p-4'>
        <div onClick={()=>setIsEditing(false)} className=''></div>
        <div className='relative bg-gray-100 p-8 rounded-lg shadow-2xl w-full max-w-md z-10'> <button className=' flex justify-end w-full' type='button' onClick={()=>setIsEditing(false)}>
        <X className='text-gray-500 '/>
        </button>
        <h2 className='text-black font-medium gap-2  '>Kategoriyi Düzenle </h2>
       <br></br>
       <form onSubmit={handleEdit} className='flex flex-col gap-6 '>
        <label className='text-left font-small text-gray-500'>Kategori İsmi:</label>
        <input  className=' h-8 w-48  rounded-lg '  type='text'
        placeholder=' Elektronik' value={name}
            onChange={(e) => setName(e.target.value)}/>
        

      <div className=
      'flex justify-end gap-2'>
        <button type='submit ' onClick={()=>setIsEditing(true)} className='bg-green-500  text-gray-50 rounded-lg w-48 h-8'>DEĞİŞİKLİKLERİ KAYDET</button>
      <button type='button ' onClick={()=>setIsEditing(false)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>VAZGEÇ</button>
        </div>
      </form>
          
  
      </div>
      </div>)}
    
   </> 
 ) 

    }
export default Categories