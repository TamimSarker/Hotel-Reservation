import Inpu from "./Inpu";
import So from "./So";

//icon
import { FaPhoneAlt } from "react-icons/fa";
import { PiGithubLogoFill } from "react-icons/pi";
import { SiMinutemailer } from "react-icons/si";
import { FaLocationDot } from "react-icons/fa6";



export default function Contact() {
  return (
    <>
        <div className="flex justify-center mt-10 ">
            <h1>Contact Us</h1>
        </div>

       <div className="flex flex-col items-center">
            <Inpu text="Name" type="text" placeholder="Enter your name"/>
            <Inpu text="Email" type="email" placeholder="Enter your email"/>
            <Inpu text="Message" type="textarea" placeholder="Enter your message"/>
            <div className="flex items-left w-2/3 lg:w-1/3 mt-4 mb-2">
                <button className="font-bold uppercase rounded-md bg-teal-400 px-10 py-2 
                text-slate-700 shadow-xl/20 shadow-black
                 hover:shadow-none " type="submit">Submit</button>
            </div> 
       </div>


       <div className=" bg-slate-200 justify-center  mt-10 gap-5">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 mx-20">
            <So text="Phone" data="01602002564" ><FaPhoneAlt  className=""/></So>
            <So text="Email" data="tamimsarker201@gamil.com" ><SiMinutemailer /></So>
            <So text="Location" data="Dhaka, Bangladesh" ><FaLocationDot /></So>
            <So text="GitHub" data="github.com/tamimsarker201" ><PiGithubLogoFill /></So>
        </div>
       </div>

       
            
        
    </>
  )
}