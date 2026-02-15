import axios from 'axios';
import { useContext, useState } from 'react';
import star from '../../assets/star.png';
import { authContext } from '../../App';
import { useNavigate } from 'react-router-dom';

export default function Hotel() {
    const [book, setBook] = useState("BOOK");
    const {auth, booking} = useContext(authContext);
    //console.log(`auth is ${auth._id}`);
    const navigate = useNavigate();
    const {usr} = history.state
    const { name, address1, city, highRate, lowRate, gallery, propertyCategory, overview, countryCode, shortDescription, _id } = usr;
    const lnt = countryCode.length;
    const isBooked = booking.map((e) => e.product_id).includes(_id);
    
    
    const str = [];
    for(let i=0; i<propertyCategory; i++){
        str.push(i);
    }
    
    async function booked (){
      if(auth){
        try {
            const res = await axios.post("http://localhost:3000/create-payment-intent", {product : usr});
            window.location.href = res.data.url;
            setBook("Booked");
            console.log( res.data.url );
        } catch (error) {
            console.error("Error during booking:", error);
        }
      }else{
        navigate("/login"); 
      }
    }
    
    return (
        <div className="w-5/6 mx-auto mb-10 mt-15">
            <div className='flex justify-between'>
                {/* Image part */}
                <div className='flex flex-col w-1/2 h-160 items-center'>
                    <img className="w-3/4 h-3/4 rounded-[20px] mb-5" src={lnt>10 ? `http://localhost:3000/${usr.gallery[0]}` : usr.gallery[0]} alt="" />
                    <div className='flex w-3/4 justify-between'>
                        <img className="w-30 h-30 rounded-[10px] " src={lnt>10 ? `http://localhost:3000/${usr.gallery[1]}` : usr.gallery[0]} alt="" />
                        <img className="w-30 h-30 rounded-[10px] " src={lnt>10 ? `http://localhost:3000/${usr.gallery[2]}` : usr.gallery[0]} alt="" />
                        <img className="w-30 h-30 rounded-[10px] " src={lnt>10 ? `http://localhost:3000/${usr.gallery[3]}` : usr.gallery[0]} alt="" />
                        <img className="w-30 h-30 rounded-[10px] " src={lnt>10 ? `http://localhost:3000/${usr.gallery[4]}` : usr.gallery[0]} alt="" />
                    </div>
                </div>
                {/* text part */}
                <div className=' flex flex-col w-1/2 h-160 justify-items-start '>
                    <div className='ml-15 mr-25'>
                        <p className='mb-5 font-bold text-2xl text-gray-500'>{name}</p>
                        <p className='mb-5'>
                            {str.map((item, index) => (
                            <img key={index} className= {`left-${index+5} h-5 w-5 inline-block`} src={star} alt="" />
                            ))}<span>({str.length})</span>
                        </p> 
                        <p className='mb-5 font-bold text-xl text-orange-400'>{address1}</p>
                        <p className='mb-5 font-bold text-teal-400'>{city}</p>
                        <p className='mb-5  text-gray-600'>{shortDescription}</p>
                        {/* <p className='mb-5'>{overview}</p> */}
                        <p className='mb-5'>$ {lowRate}</p>
                        <div className='flex mb-10'>
                            <button className='w-1/2 px-10 py-2 bg-gray-200 mr-5 hover:bg-gray-300'>Add To Cart</button>
                            <button onClick={booked} className='w-1/2 px-10 py-2 bg-orange-500 hover:bg-orange-600'
                                disabled={isBooked}>{isBooked ?'Booked':'Book Now'}</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}