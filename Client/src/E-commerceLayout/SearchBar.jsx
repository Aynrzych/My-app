import { Search } from 'lucide-react';

const App = () => {
  return (
 <nav className='hidden sm:flex items-center gap-8 rounded-md ring-1 ring-gray-200 '>
    <Search className='w-6 h-6 text-gray-500'/>
    <input id='search' placeholder='Ürün Kategori veya Marka Ara' className="text-sm outline-0 w-60"/>
 </nav>
 ) }
export default App;