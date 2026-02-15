import { useContext, useState } from 'react';
import star from '../../assets/star.png';
import { authContext } from '../../App';
import { useNavigate } from 'react-router-dom';

export default function Hotelc() {
    const [book, setBook] = useState("BOOK");
    const {auth} = useContext(authContext);
    //console.log(`auth is ${auth._id}`);

    const navigate = useNavigate();
    const {usr} = history.state
    const { name, address1, city, highRate, lowRate, gallery, propertyCategory,countryCode,shortDescription, overview } = usr;
    const lnt = countryCode.length;
    console.log(usr);

    const str = [];
    for(let i=0; i<propertyCategory; i++){
        str.push(i);
    }
    
    function booked (){
      if(auth){
        setBook("Booked");
      }else{
        navigate("/login"); 
      }
    }
    
    return (
        // <div className="w-5/6 mx-auto">
        //     <div className="flex justify-between items-center my-5">
        //         <div >
        //             <p>{usr.name}</p>
        //             <p>{usr.address1}</p>
        //             <p>
        //                 {str.map((item, index) => (
        //                 <img key={index} className= {`left-${index+5} h-5 w-5 inline-block`} src={star} alt="" />
        //                 ))}
        //             </p>
        //         </div>
        //         <div>
        //             <button onClick={booked} className='bg-blue-400 px-3 py-1 rounded hover:bg-blue-500'>{book}</button>
        //         </div>
        //     </div>
        //     <div className="flex justify-between h-130 border-2 border-blue-500">
        //         <div className="w-1/2 h-full ">
        //             <img className="w-full h-full" src={`http://localhost:3000/${usr.gallery[0]}`} alt="" />
        //         </div>
        //         <div className="grid grid-cols-2 w-1/2 h-64">
        //             <img className="w-full h-64" src={`http://localhost:3000/${usr.gallery[1]}`} alt="" />
        //             <img className="w-full h-64" src={`http://localhost:3000/${usr.gallery[2]}`} alt="" />
        //             <img className="w-full h-64" src={`http://localhost:3000/${usr.gallery[3]}`} alt="" />
        //             <img className="w-full h-64" src={`http://localhost:3000/${usr.gallery[4]}`} alt="" />
        //         </div>
        //     </div>
        //     <div>
        //         <div className='mt-5 mb-5'>
        //             <h1 className='font-bold'>{usr.name}</h1>
        //             <h2>{usr.address1}</h2>
        //             <p>{usr.shortDescription}</p>
        //         </div>
        //         <div className='my-5'>
        //             <h3 className='font-bold'>Over View</h3>
        //             <p>{usr.overview}</p>
        //         </div>
        //     </div>
        // </div>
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
                                <p className='mb-5'>{name}</p>
                                <p className='mb-5'>
                                    {str.map((item, index) => (
                                    <img key={index} className= {`left-${index+5} h-5 w-5 inline-block`} src={star} alt="" />
                                    ))}
                                </p>
                                <p className='mb-5'>{address1}</p>
                                <p className='mb-5'>{city}</p>
                                <p className='mb-5'>{shortDescription}</p>
                                {/* <p className='mb-5'>{overview}</p> */}
                                <p className='mb-5'>$ {lowRate}</p>
                                <div className='flex mb-10'>
                                    <button className='w-1/2 px-10 py-2 bg-gray-200 mr-5 hover:bg-gray-300'>Add To Cart</button>
                                    <button  className='w-1/2 px-10 py-2 bg-orange-500 hover:bg-orange-600'
                                        >{'Book Now'}</button>
                                </div>
                            </div>
                        </div>
                    </div>
        
                </div>
    )
}