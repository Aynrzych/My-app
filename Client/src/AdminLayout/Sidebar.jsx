import React from 'react'
import { LayoutDashboard, Package, TableOfContents , ArrowLeftToLine  ,UserRound, } from 'lucide-react';
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
      <aside className="fixed left-0 top-0 z-50 w-64 h-screen bg-green-900 text-white p-6 shadow-xl flex flex-col">
        <h2 className="text-2xl font-bold mb-10 border-b border-green-700 pb-4">Yönetici Paneli</h2>
        <nav className="flex flex-col gap-4">
          <NavLink to='/Admin'className="flex items-center gap-3 p-3 hover:bg-green-800 rounded-lg transition-all">
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to='/Admin/AdminProduct' className="flex items-center gap-3 p-3 hover:bg-green-800 rounded-lg transition-all">
            <Package size={20} /> Ürünler
          </NavLink>
          <NavLink to='/Admin/Categories' className="flex items-center gap-3 p-3 hover:bg-green-800 rounded-lg transition-all">
            <TableOfContents  size={20} /> Kategoriler
          </NavLink>
          <NavLink to='/Admin/Person' className='flex items-center gap-3 p-3 hover:bg-green-800 rounded-lg transition-all'>
           <UserRound  size={20}/> Kişiler
          </NavLink>
          <NavLink to='/' className="flex items-center gap-3 p-3 hover:bg-green-800 rounded-lg transition-all text-red-300 mt-52">
            <ArrowLeftToLine  size={20} /> Geri Dön
          </NavLink>
         
        </nav>
      </aside>
  )
}

export default Sidebar