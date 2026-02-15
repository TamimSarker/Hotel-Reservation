import { useNavigate } from "react-router-dom";
import { CiLogout } from "react-icons/ci";
import { LuChartBarIncreasing } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";

import R from '../../assets/R.png'
import { Link } from "react-router-dom"


export default function ProfileAll ({auth, setModule}){
    const navigate = useNavigate();
    function logout(){
        window.localStorage.removeItem('user');
        window.location.reload();
        navigate('/');
    }
    return (
        <>
            <div className="flex flex-col bg-white items-center justify-center w-50 ml-50 border-2 border-gray-400 py-4 rounded-md shadow-md shadow-gray-200 font-bold text-gray-600">
                <img className="w-20 h-20 object-cover object-center mb-2 -ml-3 rounded-full" src={auth ? `http://localhost:3000/${auth.image}`: R} alt="" />
                <a className="w-full flex rounded-md pl-5 py-2 hover:bg-gray-200" href='/deshboard' ><LuChartBarIncreasing className="mr-3 font-bld text-xl text-gray-500 "/>Deshboard</a>
                <Link className="w-full flex rounded-md pl-5 py-2 hover:bg-gray-200" to='/profile' onClick={()=> setModule((prev)=> !prev)}><CgProfile className="mr-3 font-bd text-xl text-gray-500 "/>Profile</Link>
                <Link className="w-full flex rounded-md pl-5 items-center py-2 hover:bg-gray-200" onClick={logout} ><CiLogout className="mr-2 text-bold text-2xl text-gray-500 " />LogOut </Link>
            </div>
        </>
    )
}