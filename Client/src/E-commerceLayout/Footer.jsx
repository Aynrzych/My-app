import React from 'react'
import { NavLink,Link} from 'react-router-dom'
import Logo from '../assets/Logo.png'
import {Phone,Mail,Instagram,Facebook, Twitter} from 'lucide-react'

const Footer = () => {
  return (
    <div>
      <nav className="bg-gray-800 text-white p-4 mt-16 flex flex-box md:items-center md:justify-between rounded-lg ">
        <div className="flex flex-col md:items-start items-center gap-2">
         <NavLink to="/" className='flex items-center gap-2'>
        <img src={Logo} alt="AKINCI" width="36" height="36"
         className="w-6 h-6 md:w-9 md:h-9" />
        <p className='text-md font-medium track ing-wider leading-none'> AKINCI</p>
      </NavLink>
      <p className='text-sm text-gray-400'>© 2026 AKINCI. </p>
      <p className='text-sm text-gray-400'>Tüm hakları saklıdır.</p>
        </div>
      <div>
      <p className='text-sm font-bold'>İLETİŞİM</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'><Phone className='w-4 h-4 text-gray-500'/>05302145685</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'><Mail className='w-4 h-4 text-gray-500'/>info@akinci.com.tr</p>
      </div>
      <div>
      <p className='text-sm font-bold'>KURUMSAL</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'>Hakkımızda</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'>Müşteri Hizmetleri</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'>Hakkımızda</p>
      </div>
      <div>
      <p className='text-sm font-bold'>Bizi Takip Edin</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'><Instagram className='w-4 h-4 text-gray-500'/>@akinci</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'><Facebook className='w-4 h-4 text-gray-500'/>@akinci</p>
      <p className='text-sm text-gray-400 flex items-center gap-1'><Twitter className='w-4 h-4 text-gray-500'/>@akinci</p>
      </div>
      </nav>
    </div>
    
  )
}

export default Footer