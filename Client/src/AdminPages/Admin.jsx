import React from 'react';
import { Bell,  } from 'lucide-react';
import { useState } from 'react';

const AdminPanel = () => {
  const [userName,setuserName]= useState(localStorage.getItem("userName"));
  const[token,setToken]= useState(localStorage.getItem("token"));

  return (
    

     <div>
      <main className="flex-1  p-10 overflow-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-32 bg-slate-200 p-3 rounded-full">
            <Bell className="text-gray-500" />
            
            <span className="font-medium">Hoşgeldin {userName}</span>
          </div>
        </header>

        
      
        
      </main>
    </div>
  );
};

export default AdminPanel;