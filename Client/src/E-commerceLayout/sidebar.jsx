import React from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import {useState,useEffect} from 'react'


const Sidebar = ({category,selectedCategories,setSelectedCategories}) => {
  const [searchParams , setSearchParams] = useSearchParams();
  
 useEffect(()=>{
  const categoryId = searchParams.get("category");
  if(categoryId){
    setSelectedCategories([Number(categoryId)]);
  } 
  ;},[]);

  
  const handleToggle = (id) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(item => item !== id));
      setSearchParams({ category: selectedCategories.filter(item => item !== id) }); 
    }else {
      setSelectedCategories([...selectedCategories, id]);
      setSearchParams({ category: [...selectedCategories, id] });
    }
  }

  return (
      <aside className=" rounded-lg fixed left-0 top-16 z-40 w-48  text-gray-800 p-6 shadow-xl flex flex-col border-r bg-white h-full">
        <form className='bg-gray-100 gap-2 flex flex-col z-40 w-36  h-full border-black'>
          <label className= 'flex flex-col border-b p-2 gap-4 font-medium text-gray-300'>Kategoriler</label>
          <div className='flex flex-col gap-2'>
            {category?.map((cat)=>(
            <div 
            key={cat.id} 
            onClick={() => handleToggle(cat.id)}
            className='flex items-center gap-2 p-2 hover:bg-gray-50 rounded-md cursor-pointer transition-colors '
          >
            <input
              type='checkbox' 
              className="cursor-pointer"
              checked={selectedCategories.includes(cat.id)} 
              onChange={() => {}}
            />
            <span className="text-sm font-medium">{cat.name}</span>
          </div>
        ))}
        
            </div>
          
        </form>
      </aside> 
  )
}

export default Sidebar
