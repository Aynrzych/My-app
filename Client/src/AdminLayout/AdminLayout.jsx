import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'


const AdminLayout = () => {
  return (
    <div className='flex w-full min-h-screen relative'>
      <Sidebar />
      <main className='flex-1 ml-64 min-h-screen '>
        <div className='p-10 '> 
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout