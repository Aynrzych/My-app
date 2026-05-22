import {Outlet} from 'react-router-dom'
import Sidebar from './sidebar'
import Navbar from './Navbar'


const ProductLayout = () => {
  return (
    <div className='flex flex-col min-h-screen'>
    <Navbar/>
    <div className='flex flex-1 '>
  
    <div className='flex-1 p-4'>
     <Outlet/>
    </div>
    </div></div>
  );
};

export default ProductLayout