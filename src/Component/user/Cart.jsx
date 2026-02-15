import { useEffect } from 'react'
import axios from 'axios'
import house from '../../assets/house.jpg'
import { useContext } from 'react'
import { authContext } from '../../App'
import { useState } from 'react'
import Bill from './Bill'

export default function Cart(){
    const [prod, setProd] = useState([]);
    const {auth} = useContext(authContext)
    async function fetchbill() {
        const bill = await axios.post('http://localhost:3000/user/products', auth?.email )
        console.log(bill.data);
        setProd(bill.data);
    }
    useEffect(()=>{
        fetchbill();
    },[])
    return (
        <>
            <div className="flex h-screen w-5/6 mx-auto my-5 bg-white rounded-xl shadow-lg">
                {/* Left portion */}
                <div className="w-2/3 border-r-1 border-gray-200">
                    <h1 className="mt-10 mx-10">My Cart</h1>
                    <div className="flex justify-between mt-10 mx-10">
                            <h1>1 Item Added</h1>
                            <h1>Total Price $</h1>
                    </div>
                    <hr className="mx-10"/>
                    <div className=" mt-10 mx-10 ">
                        {prod.map((e , ind ) => (
                            <Bill key={ind} e={e}/>
                        ))}
                        {/* {prod.map((e , ind) => {
                            <Bill key={ind} />
                        })} */}
                    </div>

                    
                </div>
                
                {/* Right portion */}
                <div className="w-1/3 mx-5">
                    <div className="flex justify-center mt-10"><span className="text-green-500">Cart</span> --- Delivery --- Product</div>
                    <div className="flex justify-between mt-10">
                        <p>Price Details</p>
                        <p>OverView</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>Rent</p>
                        <p>$100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>Gas Bill</p>
                        <p>$100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>Electricity Bill</p>
                        <p>$100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>Service Charge</p>
                        <p>$100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>VAT</p>
                        <p>$100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>Discount</p>
                        <p>$100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p className="bg-green-500 py-2 px-15">Total bill</p>
                        <p className="bg-gray-100 px-10 py-2">Without Discount $ 100</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <p>Total Paid</p>
                        <p>$ {100* 0.05}</p>
                    </div>
                    <div className="flex justify-between mt-2">
                        <button className="w-full bg-green-600 py-3 rounded-md hover:bg-green-500">Download Recit</button>
                    </div>
                </div>
            </div>
        </>
    )
}