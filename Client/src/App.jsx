import './App.css'
import Home from './pages/Home' 
import Detail from './pages/Detail' 
import Product from './pages/Product' 
import Payment from './pages/Payment' 
import Login from './pages/Login'
import Register from './pages/Register'
import Cart from './pages/Cart'
import Admin from './AdminPages/Admin'
import AdminProduct from './AdminPages/AdminProduct'
import Categories from './AdminPages/Categories'
import Person from './AdminPages/Person'
import Profile from './pages/Profile'
import ProductLayout from './E-commerceLayout/ProductLayout'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import MainLayout from './E-commerceLayout/MainLayout'
import AdminLayout from './AdminLayout/AdminLayout'
import PrivateRoutes from './components/ProtectedRoute'



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children: [
      {index: true, element: <Home/>},
      {path: "Detail", element: <Detail/>},
      {path: "Detail/:id", element: <Detail/>},
      {path: "Payment", element: <Payment/>},
      {path: "Cart", element: <Cart/>},
      {path: "Payment" , element: <Payment/>},
      {path: "/Profile" , element:<Profile/>},
    ],     
  },
  { path: "/Login",element: <Login/>},
  {path: "/Register",element: <Register/>},
  
  
  {
    path: "/",
    element:<ProductLayout/>,
    children:[
    {path:"/Product", element: <Product/>},
    
    ]
  },
 

  {
    path: "/Admin",
    element: <PrivateRoutes/>,
    children: [
    {  element: <AdminLayout />,  
    children: [
      {index: true, element: <Admin/>},
      {path: "AdminProduct", element: <AdminProduct/>},
      {path: "Categories", element: <Categories/>},
      {path: "Person", element: <Person/>},
    ]
  }]
},

   ]);
    
function App() {
  return (
    <>
     <RouterProvider router={router} />
    </>
  )
}

export default App
