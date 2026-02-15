import { useContext } from "react";
import { authContext } from "../../App";
import { FaRegEdit } from "react-icons/fa";
import { FaFacebookMessenger } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";


export default function UserCart({user}){
    const {image, email, role } = user;
    const {auth} = useContext(authContext);
    return(
        <>
            <div className=" flex shadow-md rounded-md">
                <div className="w-1/3 h-80 bg-orange-400 flex flex-col items-center justify-center text-white font-bold rounded-l-lg">
                    <img className='w-30 h-30 rounded-full object-center object-cover' src={auth && `http://localhost:3000/${image}`} alt="" />
                    <p className="mt-3">{auth?.username}</p>
                    <p className="mb-2 capitalize">{role}</p>
                    <FaRegEdit className="text-2xl "/>
                </div>
                <div className="w-2/3 bg-cyan-400 rounded-r-md">
                    <h1 className="font-bold text-gray-500 text-2xl pl-12 border-b-3 py-2 border-gray-300">Information</h1>
                    
                    <div className="flex justify-around mt-5">
                        <div>
                            <p className="font-bold text-gray-500 text-2xl">Email</p>
                            <p className="text-lg text-gray-600">{email}</p>
                        </div>
                        <div>
                            <p className="font-bold text-gray-500 text-2xl">Phone</p>
                            <p className="text-lg text-gray-600">01602002564</p>
                        </div>
                    </div>
                    <div className="flex mt-5 pl-12 gap-5 mt-5">
                        <div className="w-15 h-15 bg-gray-200 flex justify-center items-center rounded-md">
                            <FaFacebookMessenger className="text-4xl text-indigo-400" />
                        </div>
                        <div className="w-15 h-15 bg-gray-200 flex justify-center items-center rounded-md">
                            <FaTwitter className="text-4xl text-indigo-400" />
                        </div>
                        <div className="w-15 h-15 bg-gray-200 flex justify-center items-center rounded-md">
                            <FaInstagram className="text-4xl text-indigo-400" />
                        </div>
                    </div>
                    <div>
                        <button className="ml-12 mt-5 bg-orange-400 py-3 px-12 text-white font-bold text-xl">Delete</button>
                    </div>
                </div>
            </div>
        </>
    )
}