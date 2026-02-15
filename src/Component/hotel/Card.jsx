import axios from 'axios';
import { Link, Navigate , useNavigate, useNavigation} from 'react-router-dom';
import star from '../../assets/star.png';
import location from '../../assets/location.png';
import { use, useEffect } from 'react';
import { useState, useContext } from 'react';
import { authContext } from '../../App';

 function Card ({item}) {
    const { name, address1, city, highRate, lowRate, gallery, propertyCategory, countryCode, _id } = item;
    const [firstImage, secondImage, thirdImage, fourthImage, fifthImage] = gallery;
    const lnt = countryCode.length;
    const [diseble, setDisable] = useState(false);
    const [book, setBook] = useState("BOOK");
    const {auth, booking} = useContext(authContext);
    const navigate = useNavigate();
    const isBooked = booking.map((e) => e.product_id).includes(_id);
    useEffect(()=>{
        setBook(isBooked ? 'Booked' :'Book');
    },[])
    //console.log(item.address1, item.gallery[0]);
    const str = [];
    for(let i=0; i<propertyCategory; i++){
        str.push(i);
    }

    async function booked (){
      if(auth){
        try {
            const res = await axios.post("http://localhost:3000/create-payment-intent", {product : item});
            window.location.href = res.data.url;
        } catch (error) {
            console.error("Error during booking:", error);
        }
      }else{
        navigate("/login"); 
      }
    }

    return (
        <div className="card ">  
            <div className="flex shadow-lg rounded-md shadow-black md:grid md:bg-gray-100 lg:w-120 lg:full mb-10 hover:scale-102 transition duration-300"  >
                            <div className="w-1/3 rounded-lg lg:w-full lg:h-70 lg:flex justify-center items-center  md:w-full lg:w-full">
                                <div className= "relative h-full w-full">
                                    <img className="h-40 w-40 rounded-lg lg:h-full w-full" src={lnt>10 ? `http://localhost:3000/${firstImage}`: firstImage} alt="" />
                                    <div className='absolute top-0 right-0'>{
                                        str.map((item, index) => (
                                            <img key={index} className= {`left-${index+5} h-5 w-5 inline-block`} src={star} alt="" />
                                        ))  
                                    }</div>

                                </div>
                            </div>
            
                            <div className="w-2/3 bg-gray-100 p-2 rounded-lg md:w-full lg:w-full">
                                <div className="flex justify-between">
                                    <h1 className="font-bold text-lg">{name} </h1>
                                    
                                </div>
                                <div className="flex justify-between mt-2">
                                     <div className='flex'><img className ="h-5 w-5" src={location} alt="" /> <p>{address1}  </p></div>
                                     <strong>{lowRate}$/Night</strong>
                                </div>
                                
                              <div className='flex justify-between w-full '>
                                <Link to={`/hotel/${item._id}`} state ={item} >
                                        <button className=" px-10 bg-blue-600 text-white rounded-md px-2 py-1 mt-3 hover:bg-blue-700">
                                            Details </button>
                                </Link> 
                                
                                <button onClick={booked} className={`px-10 bg-blue-600 text-white rounded-md  py-1 mt-3 ${isBooked?'hover:bg-gray-200':'hover:bg-blue-700'}`}
                                    disabled={isBooked}>
                                            {book} </button>
                                
                              </div> 
                         </div>
                    </div>
        </div>
    )
}

export default Card;