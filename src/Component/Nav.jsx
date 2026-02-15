import urban from '../assets/urban.png'
import home from '../assets/home.png'
import menu from '../assets/menu.png'
import user from '../assets/user.png'
import cart from '../assets/cart.png'
import phone from '../assets/phone.png'
import { authContext } from '../App';
import ProfileAll from './user/ProfileAll'
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useContext } from 'react';



export function Nav({setModule}) {

  const [isOpen, setIsOpen] = useState(false);
  const {auth, setAuth} = useContext(authContext);
  const col = 'teal-200';

  function logout(){
    setAuth("");
  }

  return (
    
      <div className=" flex justify-between items-center w-5/6 h-15 mx-auto bg-teal-400 bottom-0">

        <div className="flex border-radius-50 overflow-hidden items-center space-x-2 p-2">
          <img className='h-10 w-15'  src={urban} alt="logo" />
          <NavLink to="/"> <p className="text-blue-400">UrbanStay</p> </NavLink>
        </div>
      

        <div className="hidden md:flex items-center space-x-8 mr-4 text-gray-600 text-xl " > 
          <NavLink  to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {/* <NavLink to="/login">{auth ? <button className='cursor-pointer' onClick={logout}>Logout</button> : "Login"}</NavLink>  */}
          {/* {auth && auth.role === 'owner' && 
            <>
              <NavLink to="/house/upload">Upload House</NavLink>
              <NavLink to="house/mystore">My Store</NavLink>
            </>} */}
          {auth && auth.role === 'tenant' && <><NavLink to="/cart"><img className='h-7 w-7' src={cart} alt="" /> </NavLink>
          </>}
          {auth ? <NavLink onClick={()=> setModule((prev)=> !prev)}> <img className="w-8 h-8 rounded-full object-center object-cover" src={auth ? `http://localhost:3000/${auth.image}` : user} alt=''/> </NavLink>
          :<NavLink to="/login">Login</NavLink>
          }
          
          <NavLink to="/recipe">Recipe</NavLink> 
          
        </div>
        <div className='relative md:hidden'>
          <button onClick={() => setIsOpen(!isOpen)}><img className='h-8 w-8 mr-2' src={menu} alt={menu} /></button>
          {isOpen && <div className="absolute z-1 w-50 right-0 mt-2 bg-gray-50" > 
            <ul>
              <NavLink  to="/"><li className={`font-bold p-0.5 hover:bg-teal-200`}>Home</li></NavLink >
              <NavLink  to="/contact"><li className={`font-bold p-0.5 hover:bg-${col}`}>Contact</li></NavLink >
              <NavLink  to="/login"><li className={`font-bold p-0.5 hover:bg-${col}`}>Login</li></NavLink >
              <NavLink  to="/about"><li className={`font-bold p-0.5 hover:bg-${col}`}>About</li></NavLink >
              <NavLink  to="/recipe"><li className={`font-bold p-0.5 hover:bg-${col}`}>Recipe</li></NavLink >
            </ul>
          </div>
          }

        </div>

    </div>
  )
}