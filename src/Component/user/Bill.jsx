import { useEffect } from 'react';
import axios from 'axios';
import house from '../../assets/house.jpg'
import { useContext } from 'react';
import { authContext } from "../../App";
import { useState } from 'react';
export default function Bill({e}){
    const [pdata, setPdata] = useState([])
    const {auth} = useContext(authContext);
    const Pid = e.product_id;
    const {name, address1, locationDescription, gallery, lowRate, thumbNailUrl, countryCode, propertyCategory, shortDescription} = pdata;
    console.log(gallery)
    async function fetchStoreData() {
            try {
                const res = await axios.post("http://localhost:3000/hotels/pid", {id : Pid});
                setPdata(res.data); 
            }catch(err) {
                console.error("Error fetching store data:", err);
            }
    }
    useEffect(()=>{
      fetchStoreData();
    },[])

    return(
        <>
            <div className="flex bg-white h-50  my-5 border-2 border-gray-100 rounded-md shadow-sm">
                            <div className="w-1/5 bg-blue-200 m-2">
                                <img className="w-full h-full " src={ thumbNailUrl} alt="" />          
                            </div>
                            <div className="w-4/5 m-2">
                                <div className="flex justify-between">
                                    <h1 className="text-orange-300">{pdata.name}</h1>
                                    <h1>{pdata.name}</h1>
                                </div>
                                <p>Sub Heading</p>
                                <p className='fles justify-center mx-5'>{shortDescription}</p>
                            </div>
                        </div>
        </>
        
        
    )
}