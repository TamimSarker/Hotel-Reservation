import axios from 'axios';
import { Link, Navigate , useNavigate, useNavigation} from 'react-router-dom';
import star from '../../assets/star.png';
import location from '../../assets/location.png';
import { use } from 'react';
import { useState, useContext } from 'react';
import { authContext } from '../../App';




 function Cardc ({item, setStoreData, setIsDelete, isDelete}) {
    const { name, address1, city, highRate, lowRate, gallery, propertyCategory, _id, countryCode } = item;
    const [firstImage, secondImage, thirdImage, fourthImage, fifthImage] = gallery;

    const [book, setBook] = useState("BOOK");
    const {auth} = useContext(authContext);
    const navigate = useNavigate();
    const lnt = countryCode.length;
    //console.log(item.address1, item.gallery[0]);
    const str = [];
    for(let i=0; i<propertyCategory; i++){
        str.push(i);
    }
    async function deleteHouse (){
        try {
            const res = await axios.delete(`http://localhost:3000/delete/${_id}`);
            if(res.data) setIsDelete(!isDelete)
        } catch (error) {
            console.error("Error during booking:", error);
        }
    } 

    async function fetchStoreData() {
        try {
            const res = await axios.post("http://localhost:3000/api/hotels", {userID: auth._id});
            setStoreData(res.data);
            
        }catch(err) {
            console.error("Error fetching store data:", err);
        }
    }

    return (
        <div className=" ">  
            <div className="flex shadow-lg rounded-md shadow-black md:grid md:bg-gray-100 lg:w-120 lg:full mb-10 hover:scale-102 transition duration-300"  >
                            <div className="w-1/3 md:w-full rounded-lg lg:w-full lg:h-50 lg:flex justify-center items-center ">
                                <div className= "relative h-full w-full">
                                    <img className="h-40 w-40 rounded-lg lg:h-full w-full" src={ lnt > 10 ?`http://localhost:3000/${firstImage}` :firstImage } alt="" />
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
                                <Link to={`/hotelc/${item._id}`} state ={item} >
                                        <button className="bg-blue-400 text-white rounded-md px-2 py-1 mt-3 w-20 hover:bg-blue-500">
                                            Details </button>
                                </Link> 
                                
                                <button onClick={deleteHouse} className="bg-blue-400 text-white rounded-md px-2 py-1 mt-3 w-20 hover:bg-blue-500">
                                        Delete </button>
                                
                              </div> 
                         </div>
             </div>
        </div>
    )
}

export default Cardc;