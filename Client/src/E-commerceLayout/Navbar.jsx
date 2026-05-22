import { useNavigate } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import Logo from '../assets/Logo.png'
import SearchBar from './SearchBar'
import { Heart, Home, ShoppingCart ,UserRound } from 'lucide-react'
import { useState} from 'react'
import Swal from 'sweetalert2'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'


 
const Navbar = () => {
  const { cart } = useContext(CartContext);
  const [token,setToken]=useState(localStorage.getItem("token"));
  const [userRole,setuseRole]= useState(localStorage.getItem("userRole"));
  const [userName,setuserName]= useState(localStorage.getItem("userName"));
  
  const navigate= useNavigate();

  const handleLogout=()=>{
    localStorage.removeItem("userRole");
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    
    setToken(null);
    setuseRole(null);
    setuserName(null); 
    Swal.fire('Başarılı', 'ÇIKIŞ YAPILDI', 'success');
    
    navigate('/login')
  }  
 
  return (
   
    <nav className="w-full flex items-center justify-between border-b border-gray-200 px-4 py-3">
     
      
      <NavLink to="/" className='flex items-center gap-2'>
        <img src={Logo} alt="AKINCI" width="36" height="36"
         className="w-12 h-12 md:w-12 md:h-12" />
        <p className='text-md font-medium tracking-wider leading-none'> AKINCI</p>
      </NavLink>
     
        <div className="hidden sm:flex items-center gap-6 rounded-md ring-5 ring-gray-200 justify">
        <SearchBar className= "w-4 h-4 text-gray-500"/>
        <NavLink to="/">
          <Home className='w-4 h-4 text-gray-500'/>
        </NavLink>
         <Heart className='w-4 h-4 text-gray-500'/>
         <div className="relative group ">
        <NavLink to ="Cart">
          <ShoppingCart className='w-4 h-4 text-gray-500'/>  
       </NavLink> 
          {cart.length > 0 && (
        <span className="absolute -top-2 -right-2 rounded-full w-4 h-4 bg-red-500 text-white text-xs flex items-center justify-center">
          {cart.reduce((toplam, urun) => toplam + urun.quantity, 0)}
        </span>
      )}
         </div>
         
         <div className="relative group ">       
        < >
           <UserRound className=" font-medium bg-white text-gray-500 flex flex-box  w-4 h-4 text-center" /></>
        <div className='hidden group-hover:block absolute text-center bg-gray-100 text-black'>
          {!token ?(
          <NavLink to ="/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">GİRİŞYAP </NavLink> ):
          (
            <NavLink to ="/Profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">PROFİLİM </NavLink>)
            }
          {token && userRole==="admin" && (
          <NavLink to ="/Admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">YÖNETİCİ </NavLink>)}
          {token&&
          <button 
          onClick={handleLogout} className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50"> ÇIKIŞYAP</button>}
          
        </div>
        </div>
        
        </div>
      
      </nav>    
  )
}

export default Navbar