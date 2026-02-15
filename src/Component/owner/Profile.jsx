import axios from "axios"
import { useEffect } from "react";
import { useState } from "react";
import { useContext } from "react";
import { authContext } from "../../App";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { TiSocialLinkedinCircular } from "react-icons/ti";


import { TbBrandLinkedin } from "react-icons/tb";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";

import { MdOutlineMarkEmailRead } from "react-icons/md";


import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import phone from '../../assets/phone.png'
import gmail from '../../assets/gmail.png'
import linkedin from '../../assets/linkedin.png'




export default function Profile() {
    const navigate = useNavigate();
    const {auth, setAuth} = useContext(authContext);
    const [user, setUser] = useState(null);

    async function fetchUserData() {
        try {
            const formData = new FormData();
            formData.append("userID", auth?._id);
            const res = await axios.post("http://localhost:3000/users", { userID: auth?._id });
            setUser(res.data);
        } catch (error) {
            console.log("Error fetching user data:", error);    
        }
    }
    useEffect(() => {
            fetchUserData();
    }, []);

    function logout(){
        setAuth("");
        navigate('/');
    }
    return (
        <div className="flex flex-col bg-gray-200 items-center mx-auto mb-6 h-screen lg:max-w-2/3 rounded-lg  shadow-md">
            <div className="flex justify-between items-center w-full mb-10">
                
                    <button className="ml-2 mt-2 hover:scale-[1.1] transition duration-500" onClick={()=> navigate(-1)}>
                        <IoArrowBackCircleOutline className="w-15 h-15 text-gray-500 rounded-full hover:text-blue-500"/></button>
                    <h1 className="text-4xl font-bold mt-2 text-gray-400">My Profile</h1>
                    <div className="flex">
                        <button className="mr-4 text-gray-500 font-bold text-6xl hover:scale-[1.1] hover:text-orange-500 transition duration-500"
                            onClick={logout}><IoIosLogOut/></button>
                    </div>
                
            </div>
            <div className="flex justify-center mb-10 mt-5 h-60 w-60">
                <img className="h-full w-full rounded-full object-cover object-center hover:scale-110 transition-transform duration-300" src={user ? `http://localhost:3000/${user?.image}` : phone} alt={user ? user?.username : "Loading..."} />
            </div>
           
                <p className="font-bold text-4xl text-gray-500"> {user ? user.username : "Loading..."}</p>
                <p className="font-bold text-xl mt-1 text-gray-600 uppercase"> {user ? user.role : "Loading..."}</p>
                <p className="font-bold text-xl text-gray-500">{user ? user.email : "Loading..."}</p>

                <div className="mx-auto flex justify-center w-2/3 mt-5">
                    <Link className="flex flex-col  items-center mr-10 hover:scale-[1.1] transition duration-200"><MdOutlinePhoneInTalk className="w-15 h-15 text-blue-700" /><span>01602002564</span></Link>
                    <Link className="flex flex-col items-center  mr-10 hover:scale-[1.1] transition duration-200"><MdOutlineMarkEmailRead className="w-15 h-15 text-blue-700" /><span>tamimsarker201@gamil.com</span></Link>
                    <Link className="flex flex-col items-center mr-10 hover:scale-[1.1] transition duration-200"><TiSocialLinkedinCircular className="w-15 h-15 text-blue-700"/><span>Tamim Sarker</span></Link>
                    <Link className="flex flex-col items-center mr-10 hover:scale-[1.1] transition duration-200"><FaFacebookF className="w-15 h-15 text-blue-700" /><span>Asraful</span></Link>
                </div>
                <p className="mt-5 mx-auto w-2/3">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Commodi ex vero sit! Deleniti nemo, qui saepe harum voluptatibus commodi odio autem quisquam! A cumque illum at voluptas repellat labore corrupti!</p>
            
            {/* <button onClick={fetchUserData}>fetch</button> */}
        </div>
    )
}