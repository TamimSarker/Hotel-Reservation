import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { useState } from "react";
import axios from "axios";
import InputData from "./owner/InputData";
import g from '../assets/g.png';


export default function Registration() {   
    const [imgData, setImgData] = useState(null);
    const [role, setRole] = useState("admin");
    const [textData, setTextData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        const {name, email, password} = textData;
        formData.append("name", name);
        formData.append("role", role);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("file", imgData);
         
        if(!textData.name || !textData.email || !textData.password){
            alert("Please fill all the fields");
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/register", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });        
        } catch (error) {           
            console.error("There was an error!", error);
        }
        e.target.reset();
      
    }
    function getData(nme, e) {
                setTextData({
                    ...textData,
                    [nme]: e
                });
    }
    return (
        <div className="flex flex-col justify-center items-center w-full h-screen bg-gray-200">
            <form onSubmit={handleSubmit} className="registration-form w-2/3 lg:w-[520px] bg-white p-6 rounded-2xl shadow-md flex flex-col">
                <div className="flex w-full justify-center">
                    <h2 className="text-4xl text-gray-600 font-bold mb-6 text-center">Sign Up</h2>
                </div>
                <div className="relative flex flex-col justify-center w-30 h-30  ml-45 rounded-full bg-gray-100 mb-4 border-3 border-blue-300 border-dashed hover:border-blue-400">
                    <label className="absolute w-full z-2 h-full" htmlFor="rg">
                        {imgData ? "" :<img className=" p-5" src={g} alt="" />}
                    </label>
                    <input className="w-full h-full hidden px-2 mt-10 text-wrap z-10" type="file" id='rg' required 
                        onChange={(e) => setImgData(e.target.files[0])} />
                    {imgData && <img className="absolute border-none w-full h-full object-cover rounded-full z-0" src={URL.createObjectURL(imgData)} alt="Preview" />}
                </div>
                <InputData getData={getData} title="Full Name" type="text" fName="name" place="Enter Name" />
                <InputData getData={getData} title="Full Name" type="text" fName="email" place="Enter Email" />
                <InputData getData={getData} title="Password" type="text" fName="password" place="Enter Password" />
                <p className="font-bold text-gray-500">Role</p> <br />
                <div className="flex justify-between mt-[-10px] mb-5 text-gray-600 font-bold">
                    <div><input id="tanent" type="radio" name="gender" value="tenant" onChange={(e) => setRole(e.target.value)} /> 
                            <label className="ml-3" htmlFor="tanent">Tanent</label>
                    </div><br/>
                    <div><input id="owner" type="radio" name="gender" value="owner" onChange={(e)=> setRole(e.target.value)}  /> 
                            <label className="ml-3" htmlFor="owner">Owner</label>
                    </div><br/>
                </div>
                <button type="submit" className="w-full bg-blue-500 py-2 rounded-xl my-2 uppercase font-bold" >
                    Register
                </button>
                <p className="ml-0 mt-2 font-bold text-gray-600">Already have an account!
                    <Link to="/login" className="text-blue-500 font-bold ml-3 underline">Register</Link>
                </p>
            </form>
        </div>
  );
}