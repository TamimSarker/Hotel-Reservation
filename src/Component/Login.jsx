import { Link } from "react-router-dom";
import axios from "axios";
import { useContext, useState } from "react";
import { authContext } from "../App";
import { useNavigate } from "react-router-dom";
import InputData from "./owner/InputData";

export default  function Login() {

    const {setAuth} = useContext(authContext);
    const navigate = useNavigate();
    const [textData, setTextData] = useState({
        email: "",
        password: ""
    }); 
    function getData(nme, e) {
        setTextData({
            ...textData,
            [nme]: e
        });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("email", textData.email);
        formData.append("password", textData.password);
       console.log(textData);
        // Add your login logic here
       if(!textData.email || !textData.password){
            alert("Please fill all the fields");
            return;
        }
        try {
           const response = await axios.post("http://localhost:3000/login", {
                email: textData.email,
                password: textData.password
           });
                localStorage.setItem("user", JSON.stringify(response.data))
                setAuth(response.data);          
                navigate("/")
            
        } catch (error) {           
            console.error("There was an error! user not found", error);
        }
        localStorage.setItem("islogedin", true);
        e.target.reset();
    };

    
    return (
        
        <div className="flex justify-center items-center w-full h-screen bg-gray-200">
            <form onSubmit = {handleSubmit} className="login-form w-2/3 lg:w-125 bg-white p-6 rounded-lg shadow-md flex flex-col">
                <h2 className="text-4xl font-bold mb-10 text-center uppercase text-gray-500">Login</h2>
                <div className="flex flex-col mb-2">
                    <InputData getData={getData} title="Email Address" type="email" fName="email" place="Enter your email" />
                </div>
                <div className="flex flex-col mb-2">
                    <InputData getData={getData} title="Password" type="password" fName="password" place="Enter your password" />
                </div>
                <button type="submit" className="w-full bg-blue-500 py-2 rounded-xl my-2 uppercase font-bold" >
                    Login
                </button>
                <p className="ml-0 mt-2 font-bold text-gray-600">You don't have an account!
                    <Link to="/registration" className="text-blue-500 font-bold ml-3 underline">Register</Link>
                </p>
            </form>

            
        </div>
        

       
  );
};


