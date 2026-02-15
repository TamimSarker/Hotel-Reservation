import { useState, useEffect } from "react";
import axios from "axios";
import Cardc from "../owner/Cardc";

export default function AdminStore(){
    const [hotels, setHotels] = useState([]);
    const [isDelete, setIsDelete] = useState(true);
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
            <h1>admin panel</h1>
            <div className="w-5/6 mx-auto grid md:grid-cols-2 lg:grid-cols-3 justify-items-center">
                {hotels.length > 0 && hotels.map((item, index) => (
                   <Cardc key={index} item={item} setIsDelete={setIsDelete} isDelete={isDelete}/>
                ))}
            </div>
        </>
        
    )
}