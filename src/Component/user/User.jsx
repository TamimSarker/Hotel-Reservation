import { use, useEffect, useState } from "react"
import UserCart from "./UserCart"
import axios from "axios"

export default function User (){
    const[users, setUsers] = useState();
    async function fetchtUser(){
        const res = await axios.get('http://localhost:3000/allusers');
        setUsers(res.data);
    }
    useEffect(()=>{
        fetchtUser();
    },[])
    return(
        <>
            <div className="w-5/6 mx-auto">
                <h1>users {users?.length}</h1>
                <div className=" w-full grid grid-cols-2 gap-4">
                    {users && users.map((user)=>(
                    <UserCart key={user._id} user={user}/>
                ))}
                </div>
                
            </div>
        </>
    )
}