import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button'
import axios from 'axios'
import Swal from 'sweetalert2';



const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/auth",
        { username, email, password });
      console.log(response.data);
      Swal.fire('Kayıt Başarılı', 'Hesabınız başarıyla oluşturuldu. Giriş yapabilirsiniz.', 'success');
      navigate("/Login");

    } catch (err) {
      console.error(err);
      Swal.fire('Kayıt Başarısız', 'Lütfen bilgilerinizi kontrol edin.', 'error');
    }
  }
  return (

    <div className='bg-green-50 min-h-screen mx-autotay flex flex-col items-center p-6'>
      <h1 className='text-2xl font-bold text-green-800 mb-6'>KAYIT OL</h1>

      <form onSubmit={handlesubmit} className='w-full max-w-sm flex flex-col gap-5 bg-white p-6 rounded-lg shadow-md'>
        <label className='flex flex-col gap-4 font-semibold text-gray-700'>
          Kullanıcı Adı:
          <input
            type="text"
            className='border border-gray-300 rounded-md p-2 focus:ring-2 , focus:ring-green-500 outline-none'
            placeholder='Kullanıcı Adı'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        <label className='flex flex-col gap-4 font-semibold text-gray-700'>
          E-posta:
          <input
            type="email"
            className='border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none'
            placeholder='info@gmail.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className='flex flex-col gap-4 font-semibold text-gray-700'>
          Şifre:
          <input
            type="password"
            className='border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-500 outline-none'
            placeholder='********'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <div className='flex flex-col justify-center gap-3 mt-2 items-center'>
          <Button type="submit" label="Oturum Aç" />
        </div>

      </form>
    </div>
  )
}

export default Register