import { Link } from "react-router-dom"
import Admin from "./Admin/Admin";
import { MdOutlineBedroomParent } from "react-icons/md";
import { CiBookmarkCheck } from "react-icons/ci";
import { IoCloudUploadOutline } from "react-icons/io5";
import { MdStorefront } from "react-icons/md";
import { FaOpencart } from "react-icons/fa6";
import { useContext } from "react";
import { authContext } from "../App";


export default function DeshBoard (){
    const {auth} = useContext(authContext);
    const role = auth?.role;
    // console.log(role);
    // const role = "admin"
    return (
        <>
            <div className="w-5/6 h-screen mx-auto bg-cyan-200 flex flex-col justify-center items-center ">
            {/* admin */}
                {role==="admin" ? 
                <Admin/> : 
                    <><div className=" w-full flex flex-col justify-center items-center -mt-15 ">
                        <CiBookmarkCheck className="text-5xl mb-3 "/>
                        <p className="mb-3 ">Deshboard</p>
                    </div>
                <div className="flex w-1/2  h-80 m-2">
                    <Link to='/' className="w-1/2 bg-cyan-400 rounded-lg mr-4 hover:scale-102 duration-200 hover:shadow-md">
                        <div className=" w-full h-full flex flex-col justify-center items-center ">
                            <MdOutlineBedroomParent className="text-5xl mb-3 text-gray-200 "/>
                            <p className="mb-3 font-bold text-gray-500">Buy Home</p>
                            <p className="w-full flex justify-center px-4 text-gray-500">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>
                        </div>
                    </Link>
                    <Link to='house/upload' className="w-3/6 bg-green-200 rounded-lg hover:scale-102 duration-200 hover:shadow-md">
                        <div className="h-full flex flex-col justify-center items-center">
                            <IoCloudUploadOutline className="text-5xl mb-3 text-cyan-400"/>
                            <p className="mb-3 font-bold text-gray-500">Upload Your House</p>
                            <p className="w-full flex justify-center px-4 text-gray-500">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>

                        </div>
                    </Link>
                </div>
                    <div className="flex w-1/2 h-80 m-2">
                        <Link to='house/mystore' className="w-3/6 bg-green-200 rounded-lg mr-4 hover:scale-102 duration-200 hover:shadow-md">
                            <div className="h-full flex flex-col justify-center items-center">
                                <MdStorefront className="text-5xl mb-3 text-cyan-400"/>
                                <p className="mb-3 font-bold text-gray-500">My Store</p>
                                <p className="w-full flex justify-center px-4 text-gray-500">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>
                            </div>
                        </Link>
                        <Link to='cart' className="w-3/6 bg-cyan-400 rounded-lg hover:scale-102 duration-200 hover:shadow-md">
                            <div className="h-full flex flex-col justify-center items-center">
                                <FaOpencart className="text-5xl mb-3 text-gray-200 "/>
                                <p className="mb-3 font-bold text-gray-500">My Cart</p>
                                <p className="w-full flex justify-center px-4 font-bo text-gray-500 ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>

                            </div>
                        </Link>
                    </div>
                    </>
                }
                    

                
            </div>
        </>
    )
}