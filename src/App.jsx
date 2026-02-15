import { createContext, useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import axios from 'axios'
import Contact from './Component/Contact'
import About from './Component/About'
import Recipe from './Component/Recipe'
import RecipeDetail from './Component/RecipeDetail'
import Login from './Component/Login'
import Registration from './Component/Registration'
import UploadHouse from './Component/owner/UploadHouseDetails'
import MyStore from './Component/owner/myStore'
import Profile from './Component/owner/Profile'
import Cart from './Component/user/cart'
import Hotelc from './Component/owner/Hotelc'
import DeshBoard from './Component/Deshboard'

import './App.css'
import { Nav } from './Component/Nav'
import Sction from './Component/hotel/Sction'
import Footer from './Component/Footer'
import Hotel from './Component/hotel/Hotel'
import ProfileAll from './Component/user/ProfileAll'
import AdminStore from './Component/Admin/AdminStore'
import User from './Component/user/User'

export const authContext = createContext();
function App() {
  const [auth, setAuth] = useState(null);
  const [booking, setBooking] = useState([]);
  const [module, setModule] = useState(false);
  const islog = JSON.parse(localStorage.getItem("user"));
  useEffect(()=>{
    setAuth(islog);
    fetchBooking();
  },[])
    async function fetchBooking(){
      const {data} = await axios.get('http://localhost:3000/bookingHouse');
      setBooking(data);
    }


  return (
    <>
      <authContext.Provider value={{ auth, setAuth, booking }}>
        <div className="relative">
          <Nav setModule={setModule}/>
          {module && <div className='absolute z-10 right-40 '><ProfileAll auth={auth} setModule={setModule}/></div>}
          {/* {auth && <p className='text-right w-5/6 mx-auto mt-2'>Welcome, {auth.username}</p>} */}
          
          <Routes >
            <Route path='/' element={ <Sction/>} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About/>} />
            <Route path='/recipe' element={<Recipe/>} />
            <Route path='recipe/:id' element={<RecipeDetail/>} />
            <Route path='/login' element={<Login/>} />  
            <Route path='/registration' element={<Registration/>} /> 
            <Route path='/hotel/:id' element={<Hotel/>} />
            <Route path='/hotelc/:id' element={<Hotelc/>} />
            <Route path='success' element={<h1 className='text-center mt-20 text-3xl font-bold'>Payment Successful!</h1>} />
            <Route path='cancel' element={<h1 className='text-center mt-20 text-3xl font-bold'>Payment Cancelled!</h1>} />
            <Route path='deshboard/house/upload' element={<UploadHouse/>} />
            <Route path='deshboard/house/mystore' element={<MyStore/>} />
            <Route path='deshboard/house/adminstore' element={<AdminStore/>} />
            <Route path='deshboard/house/allUser' element={<User/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/deshboard' element={<DeshBoard/>} />
            <Route path='/cart' element={<Cart/>} />
          </Routes>
          {/* <Footer /> */}
        </div>
      </authContext.Provider>
      
    </>
  )
}

export default App;
