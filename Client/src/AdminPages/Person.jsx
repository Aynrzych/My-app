import React from 'react'
import{useState} from 'react'
import { X } from 'lucide-react';
import axios from 'axios';
import { useEffect } from 'react';
import Swal from 'sweetalert2';

const Person = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [person, setPerson] = useState([]);
  const [username, setUsername] = useState('');
  const[email,setEmail] = useState('');
  const[password,setPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [role, setRole] = useState('');

  const addPerson = async () => {
    
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/users", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
      const adminler = response.data.filter((item) => item.role === "admin");
    setPerson(adminler);
      console.log(response.data);
    } catch (err) {
      console.error("Kişiler yüklenemedi", err);
    }
  };

  useEffect(() => {
    addPerson();
  }, []);
  const handlesubmit = async(e)=>{
    e.preventDefault();
  
  try{
    const token = localStorage.getItem("token");
    
    const response=await  axios.post("http://localhost:5000/api/users",
      {username,email,password,role},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    Swal.fire('Eklendi', 'Kullanıcı başarıyla eklendi.' ,'success');
    setUsername('');
    setRole('');
    setEmail('');
    setPassword('');
    setIsOpen(false);
    addPerson(); 

  }catch(err){
    console.error(err);
    Swal.fire('Hata', "Kayıt oluşturulamadı", 'error');

  }
  }
  const handleDelete = async(id) => {
  if (window.confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) {
  try {
    const token = localStorage.getItem("token");
     await axios.delete ("http://localhost:5000/api/users/" + id, {
     headers: {
     Authorization: `Bearer ${token}`
   }});
    Swal.fire('Silindi' ,'Kullanıcı başarıyla silindi.', 'success');
    addPerson();
  }catch(err){
    console.error(err);
    Swal.fire('Hata', 'Lütfen tekrar deneyiniz', 'error');
   }}
  }
    const handleEdit= async(e) =>{
    e.preventDefault();
      if(window.confirm("Bu kullanıcıyı düzenlemek istedğinize misiniz?")){
        try{
    const token = localStorage.getItem("token");
    
    const response=await  axios.put("http://localhost:5000/api/users/" + editId,
      {username,email,password,role},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }}
    );
    Swal.fire('Güncellendi' , 'Kullanıcı başarıyla güncellendi.', 'success');
    setUsername('');
    setEmail('');
    setPassword('');
    setRole('');
    setIsEditing(false);
    addPerson();
  }catch(err){
    console.error(err);
    Swal.fire('Hata','Lütfen tekrar deneyiniz.', 'error');
    }
  }
   
  }


  return (
    <>
    <div className='w-full'>
      <h1 className='text-2xl font-bold mb-6 '>KULLANICILAR</h1>
      <button className=' bg-green-600  text-white p-2 rounded-md w-52    ,justify-end' onClick={()=>{setUsername('');setIsOpen(true)}}>YENİ KULLANICI EKLE</button> 
      <div className='flex flex-col justify-center  gap-4 mt-4 items-center'/>
         
      <table className='w-full  border-collapse border border-gray-100'>
        <thead className='bg-gray-100'>
          <tr>
            <th className='border border-gray-300 p-2 text-left'>id</th>
            <th className='border border-gray-300 p-2 text-left ' >Kullanıcı Adı</th>
            <th className='border border-gray-300 p-2 text-left'>E-mail</th> 
            <th className='border border-gray-300 p-2 text-left'>Rol</th>
            <th className='border border-gray-300 p-2 text-left'>Durum</th>
         </tr> 
        </thead>
        <tbody>
          {
            person.map((item)=>(
            <tr key={item.id} className="hover:bg-gray-50">
              <td className='border border-gray-300 p-2'>{item.id}</td>
              <td className='border border-gray-300 p-2'>{item.username}</td>
              <td className='border border-gray-300 p-2'>{item.email}</td>
              <td className='border border-gray-300 p-2'>{item.role}</td>
              <td className='border border-gray-300 p-2'>{item.durum}
              <div className="flex justify-center gap-3">
                <button 
                 onClick={() => {
                  setIsEditing(true);
                  setEditId(item.id);
                  setEmail(item.email);
                  setUsername(item.username);
                  setRole(item.role); }} 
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
              </div>
              </td>
            </tr>
            ))
          }
        </tbody>
      </table>
      </div>
      {isOpen &&(
        <div className='fixed inset-0 flex w-screen items-center justify-center p-4'>
         <div onClick={()=>setIsOpen(false)} className=''></div>
          <div className='relative bg-gray-100 p-8 rounded-lg shadow-2xl w-full max-w-md z-10'> 
            <button className=' flex justify-end' type='button' onClick={()=>setIsOpen(false)}>
           <X className='text-gray-500 text-right justify-end'/>
            </button>
            <h2 className='text-black font-medium gap-2  '>Yeni Kullanıcı Ekle </h2>
             <br></br>
      
            <form onSubmit={handlesubmit} className='flex flex-col gap-6 '>
              <label className='text-left font-small text-gray-500'>Kullanıcı Adı:</label>
              <input  className=' h-8 w-48  rounded-lg '  type='text'
              placeholder=' Aynur' value={username}
                  onChange={(e) => setUsername(e.target.value)}/>
              <label className='text-left font-small text-gray-500'>E-mail:</label>
              <input  className=' h-8 w-48  rounded-lg '  type='email'
              placeholder=' email@example.com' value={email}
                  onChange={(e) => setEmail(e.target.value)}/>
              <label className='text-left font-small text-gray-500'>Şifre:</label>
              <input  className=' h-8 w-48  rounded-lg '  type='password'
              placeholder=' Şifre' value={password}
                  onChange={(e) => setPassword(e.target.value)}/>
              <label className='text-left font-small text-gray-500'>Rol:</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className='h-8 w-48 rounded-lg'>
               <option value="">Rol Seçiniz</option>
               <option value="admin">Admin</option>
               <option value="user">User</option>
              </select>
              
      
            <div className=
            'flex justify-end gap-2'>
            <button type='submit ' onClick={()=>setIsOpen(true)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>KAYDET         
            </button>
            <button type='button ' onClick={()=>setIsOpen(false)} className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>VAZGEÇ
            </button>
            </div>
            </form>
        </div>
      </div>)}

      {isEditing&&(
        <div className='fixed inset-0 flex w-screen items-center justify-center p-4'>
        <div onClick={()=>setIsEditing(false)} className=''></div>
         <div className='relative bg-gray-100 p-8 rounded-lg shadow-2xl w-full max-w-md z-10'> <button className=' flex justify-end' type='button' onClick={()=>setIsEditing(false)}>
            <X className='text-gray-500 text-right justify-end'/>
          </button>
          <h2 className='text-black font-medium gap-2  '>Kullanıcı Düzenle </h2>
         <br></br>
        <form onSubmit={handleEdit} className='flex flex-col gap-6 '>
          <label className='text-left font-small text-gray-500'>Kullanıcı Adı:</label>
          <input  className=' h-8 w-48  rounded-lg '  type='text' 
          placeholder=' Aynur' value={username}
              onChange={(e) => setUsername(e.target.value)}/>
          <label className='text-left font-small text-gray-500'>E-mail:</label>
          <input  className=' h-8 w-48  rounded-lg '  type='email'
          placeholder=' email@example.com' value={email}
              onChange={(e) => setEmail(e.target.value)}/>
          <label className='text-left font-small text-gray-500'>Şifre:</label>
          <input  className=' h-8 w-48  rounded-lg '  type='password'
          placeholder=' Şifre' value={password}
              onChange={(e) => setPassword(e.target.value)}/>
              <div className='flex justify-end gap-2'>
              <button type='button'onClick={()=>setIsEditing(true)} className='bg-green-500 text-gray-50 rounded-lg w-48 h-8'>DEĞİŞİKLİKLERİ KAYDET</button>
              <button type= 'button' onClick={()=>setIsEditing(False)}
              className='bg-green-500 text-gray-50 rounded-lg w-20 h-8'>VAZGEÇ</button>
              </div>
        </form>
        </div>
      </div>)}
      </>
      )
}

export default Person