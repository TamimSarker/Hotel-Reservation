import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { authContext } from "../../App";
import Card from "../hotel/Card";

export default function MyStore() {
    const {auth} = useContext(authContext);
    const [storeData, setStoreData] = useState([]);
    async function fetchStoreData() {
        try {
            const res = await axios.post("http://localhost:3000/api/hotels", {userID: auth._id});
            setStoreData(res.data);
            
        }catch(err) {
            console.error("Error fetching store data:", err);
        }
    }

    useEffect(() => {
        fetchStoreData();
    },[storeData]);
 
    // function toUrl(item) {
    //     if (!item) return item;
    //     if (item.startsWith('http')) return item;
    //     // handle both Windows and POSIX paths, or filenames
    //     return `http://localhost:3000/uploads/${item.split(/[\\/]/).pop()}`;
    // }
    
    return (
        <>
            <h1 className="flex justify-center">My Store {storeData.length}</h1>
            <div className="flex flex-col w-full items-center mx-auto">
                {storeData.length > 0 && storeData.map((item, index) => (
                    <div key={index} className="flex border-2 border-gray-300 m-5 p-5 rounded-lg w-2/3">
                        <div className="grid grid-cols-2 gap-2 mt-2 bg-gray-400">
                            {item.gallery && item.gallery.map((imgUrl, imgIndex) => (
                               <> <img key={imgIndex} src={`http://localhost:3000/${imgUrl}`} alt={`Gallery ${imgIndex}`} className="w-40 h-30 object-cover"/>   
                                    <Card key={index} item={item} setStoreData={setStoreData}/>
                                </>
                            ))}
                        </div>
                        <div>
                            <h2 className="font-bold text-lg mb-2">{item.name}</h2> 
                            <p className="mb-1">Address: {item.address}</p>
                            <p className="mb-1">City: {item.city}</p>
                            <p className="mb-1">Category: {item.propertyCategory}</p>
                            <p className="mb-1">Low Rate: ${item.lowRate}</p>
                        </div>
                        
                    </div>
                   

                ))}
                {/* <div className="w-80 h-50 border-2 border-gray-400">
                    <img src="" alt="" />
                </div>
                <div className="w-80 h-50 border-2 border-gray-400">
                    <img src="" alt="" />
                </div>
                <div className="w-80 h-50 border-2 border-gray-400">
                    <img src="" alt="" />
                </div>
                <div className="w-80 h-50 border-2 border-gray-400">
                    <img src="" alt="" />
                </div> */}
            </div>
        </>
    );
}