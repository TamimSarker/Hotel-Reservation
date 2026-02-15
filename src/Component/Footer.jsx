import Social from "./Social";
import gmail from "../assets/gmail.png"
import phone from "../assets/phone.png"
import address from "../assets/address.png"
import linkedin from "../assets/linkedin.png"



export default function Footer() {
  return (
    <div className="w-5/6 mx-auto bg-slate-600 text-center p-4 text-slate-400">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 space-x-5 mb-2 border-b-2 border-black">
            
            <div className="sm: mb-5 text-left ">
                <h2 className="font-bold mb-4 mx-2 px-2">About Us</h2>
                <p className="text-sm text-slate-400 text-left px-2 mx-2 mb-2">UrbanStay is your trusted partner 
                  in finding the perfect urban accommodation. 
                  We are dedicated to providing exceptional service and 
                  a seamless experience for our clients.
                  Cottage out enabled was entered greatly prevent message. 
                  No procured unlocked an likewise. Dear but what she been over gay felt body. 
                  Six principles advantages and use entreaties decisively. Eat met </p>
            </div>

            <div className="sm: mb-5 text-left "> 
              <div className="mx-2 px-2 pb-2">
                <h1 className="font-bold mb-4">Emergency Contact</h1>       
                <Social image={address} name="Bhurulia, DUET"/>
                <Social image={phone} name="01602002564"/>
                <Social image={gmail} name="tamimsarker201@gmail.com"/>
                <Social image={linkedin} name="Social Media"/>
              </div>
            </div>

            <div className="text-left mb-5 ">
              <h1 className="font-bold mb-4 mx-2 px-2">Contact Us</h1>
              <div className="mx-2 px-2 text-sm pb-2">
                <p>skskfng sfns nsflk s aljfsv </p>
                <p>skskfng sfns nsflk s aljfsv </p>
                <p>skskfng sfns nsflk s aljfsv </p>
                <p>skskfng sfns nsflk s aljfsv </p>
                <p>skskfng sfns nsflk s aljfsv </p>
              </div>
            </div>

            <div className="text-left mb-5 "> 
              <h1 className="font-bold mb-4 mx-2 px-2">Services </h1>
              <div className="text-left text-sm mx-2 px-2 pb-2">
                <p>Buy house</p>
                <p>Rent House </p>
                <p>Sell House </p>
                <p>Sell Your Properties </p>
                <p className="">skskfng sfns nsflk s aljfs</p>
              </div>
            </div>


        </div>
      <p >&copy; 2024 UrbanStay. All rights reserved.</p>
    </div>
  )
}