import axios from "axios";
import cart from '../../assets/cart.png';
import { FaOpencart } from "react-icons/fa6";

import { useEffect, useState, useContext } from "react";
import { authContext } from "../../App";
import Cardc from "./Cardc";

export default function MyStore() {
    const {auth} = useContext(authContext);
    const [storeData, setStoreData] = useState([]);
    const [isDelete, setIsDelete] = useState(true);
    const _id = auth?._id;
    async function fetchStoreData() {
        try {
            const res = await axios.post("http://localhost:3000/api/hotels", {userID: auth?._id});
            setStoreData(res.data);
            
        }catch(err) {
            console.error("Error fetching store data:", err);
        }
    }
   
    useEffect(() => {
        fetchStoreData();
    },[isDelete]);
 
    return (
        <>
            <div className="flex justify-center gap-10 mb-10">
            <div className='flex flex-col justify-center items-center'>
                <FaOpencart  className="font-bold text-orange-400 w-20 h-20 "/>  
                <p className="font-bold text-blue-400 text-2xl">My Uploaded Houses</p>
                <p>{storeData.length}</p>
            </div>               
                            
            </div>
            
            <div className="w-5/6 mx-auto grid md:grid-cols-2 lg:grid-cols-3 justify-items-center">
                {storeData.length > 0 && storeData.map((item, index) => (
                   <Cardc key={index} item={item} setIsDelete={setIsDelete} isDelete={isDelete}/>
                ))}
            </div>
        </>
    );
}