import axios from 'axios'
import MidSection from '../MidSection';
import house from '../../assets/house.jpg'
import AdobeStock from '../../assets/AdobeStock.jpeg'
import Card from './Card'
import Footer from '../Footer';
import { useEffect, useState,createContext } from 'react';



export default function Sction() {
  const [hotels, setHotels] = useState([]);
  const fetchHotels = async () => {
    try {
      const response = await axios.get("http://localhost:3000/hotels"); 
      setHotels(response.data);
    } catch (error) {
      console.error("Error fetching hotels data", error);
    }
  };
  useEffect(()=>{
    fetchHotels();
  },[])
  return (
    <>
    <div className='relative w-5/6 mx-auto z-2' >
        {/* <div className=' bg-gray-800 text-white top-0 h-160 w-full'>
          <p>hfdsafjb</p>
        </div> */}
        {/* <img className="h-100 lg:h-180 w-full rounded-lg" src={AdobeStock} alt="" /> */}
        <div className='absolute w-1/2 h-full  flex flex-col mt-20 ml-20'>
          <p className='text-gray-400 font-bold text-6xl'>You focus on travel</p>
          <p className='text-gray-500 font-bold text-4xl mb-30'>We will manage your stay</p>
          <p className='text-gray-400 font-bold text-4xl'>We help people to getting home and renting with good price</p>
          {/* <p className='text-gray-500 font-bold text-xl'>Lorem ipsum dolor sit,
             amet consectetur adipisicing elit. Ullam illum ipsum ratione consequatur
             nostrum aliquid facere sequi perferendis non tempora culpa ab voluptatibus 
             pariatur quibusdam, officia cumque impedit! Sit, perspiciatis?
             Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, illum, 
             repudiandae amet consectetur beatae exercitationem quos reiciendis fuga 
             necessitatibus dolorem sit fugit mollitia provident nostrum sapiente corporis nulla placeat quam.
             </p> */}
             <button className='bg-green-400 w-1/5 mt-15 p-2 text-xl text-white font-bold rounded-md hover:bg-green-500'>Get Started </button>
        </div>
        <div className=' '>
          <img className="h-100 lg:h-180 w-full rounded-lg" src={AdobeStock} alt="" />
        </div>
    </div>
    <MidSection/>
    <div className='w-5/6 mx-auto '>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 justify-items-center">
            {hotels.map((item)=>(
              <Card key={item._id} item={item} />
            ))}
        </div>
    </div>
    <Footer/>
    </>
  )
}