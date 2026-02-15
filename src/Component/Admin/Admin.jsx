import { Link } from "react-router-dom"
import { MdStorefront } from "react-icons/md";
import { FaOpencart } from "react-icons/fa6";

export default function Admin(){
    return(
            <>   
                    <div className="flex w-1/2 h-80 m-2">
                        <Link to='house/upload' className="w-3/6 bg-cyan-400 rounded-lg mr-4 hover:scale-102 duration-200 hover:shadow-md">
                            <div className="h-full flex flex-col justify-center items-center">
                                <FaOpencart className="text-5xl mb-3 text-gray-200 "/>
                                <p className="mb-3 font-bold text-gray-500">My Cart</p>
                                <p className="w-full flex justify-center px-4 font-bo text-gray-500 ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>
                            </div>
                        </Link>
                        <Link to='house/adminstore' className="w-3/6 bg-green-200 rounded-lg  hover:scale-102 duration-200 hover:shadow-md">
                            <div className="h-full flex flex-col justify-center items-center">
                                <MdStorefront className="text-5xl mb-3 text-cyan-400"/>
                                <p className="mb-3 font-bold text-gray-500">My Store</p>
                                <p className="w-full flex justify-center px-4 text-gray-500">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>
                            </div>
                        </Link>                      
                    </div>
                    <div className="flex w-1/2 h-80 m-2">
                        <Link to='house/allUser' className="w-3/6 bg-green-200 rounded-lg mr-4 hover:scale-102 duration-200 hover:shadow-md">
                            <div className="h-full flex flex-col justify-center items-center">
                                <MdStorefront className="text-5xl mb-3 text-cyan-400"/>
                                <p className="mb-3 font-bold text-gray-500">All User</p>
                                <p className="w-full flex justify-center px-4 text-gray-500">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>
                            </div>
                        </Link>
                        <Link to='house/upload' className="w-3/6 bg-cyan-400 rounded-lg hover:scale-102 duration-200 hover:shadow-md">
                            <div className="h-full flex flex-col justify-center items-center">
                                <FaOpencart className="text-5xl mb-3 text-gray-200 "/>
                                <p className="mb-3 font-bold text-gray-500">User Store</p>
                                <p className="w-full flex justify-center px-4 font-bo text-gray-500 ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error cum quasi, ipsam architecto quo dolorum quod provident .</p>

                            </div>
                        </Link>
                    </div>
            </>
    )
}