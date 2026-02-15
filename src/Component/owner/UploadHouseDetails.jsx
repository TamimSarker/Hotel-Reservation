import React, { useState, useContext } from "react";
import axios from "axios";
import InputData from "./InputData";
import { authContext } from "../../App";
import house from '../../assets/house.jpg'
import g from '../../assets/g.png'

export default function UploadHouse() {

    const {auth} = useContext(authContext);
    const [textData, setTextData] = useState({
        name: "",
        address: "",
        city: "",
        propertyCategory: "",
        lowRate: "",
        description: ""
    });
    const [fileData, setFileData] = useState([]);
    const [urls, setUrls] = useState([]);
    function getData(nme, e) {
        setTextData({
                ...textData,
                [nme]: e
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData();
        // attach user id if available
        formData.append("userID", auth._id);
        formData.append("name", textData.name);
        formData.append("address", textData.address);
        formData.append("city", textData.city);
        formData.append("propertyCategory", textData.propertyCategory);
        formData.append("lowRate", textData.lowRate);
        formData.append("description", textData.description)
        try{
            // Append each file under the field name 'image' (matches server `upload.array('image')`)
            fileData.forEach((file) => formData.append("image", file));

            // Let axios set the Content-Type (including the multipart boundary). Do not set it manually.
            const res = await axios.post("http://localhost:3000/api/hotels/upload", formData);
            console.log("House details uploaded successfully:", res.data);
            // Extract gallery array from response
            e.target.reset();
            setFileData([]);
        }catch(err){
            console.error("Error uploading house details:", err);
        } 
    }
  return (
        <>
        <section className="grid grid-cols-1 md:grid-cols-2 p-5 w-full mx-auto">
            <div className="flex flex-col max-w-md mx-auto ">
                <h1 className=" font-bold text-gray-600 text-2xl uppercase">Upload House Details {auth ? auth._id : "Guest"}</h1> 
                <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-2 ">
                            <InputData getData={getData} title="House Name" type="text" fName="name" place="Enter Name" />
                            <InputData getData={getData} title="Address" type="text" fName="address" place="Enter address"/>
                            <InputData getData={getData} title="City Name" type="text" fName="city" place="Enter City Name" />
                            <InputData getData={getData} title="Property Category" type="number" fName="propertyCategory" />
                            <InputData getData={getData} title="Low Rate" type="text" fName="lowRate" />
                            <h1 className="font-bold text-gray-500">Description</h1>
                            <textarea onChange={(e) => getData('description', e.target.value)} className="border-2 border-gray-200 rounded-xl px-2 mb-4" name="description" id="" placeholder="Write short description"></textarea>
                        </div>
                        
                        <button  className="w-full bg-blue-500 py-2 rounded-xl" type="submit">Upload</button>            
                </form>
           </div>

            <div className="relative flex flex-col max-w-2xl mt-0 border-2 border-gray-200 rounded-xl">
                <div className="flex flex-col flex-grow justify-center items-center w-full border-2 border-gray-200 ">                 
                        <label className="flex justify-center items-center font-bold text-gray-500 w-full h-full z-10" htmlFor="fild">
                          {fileData.length == 0 && <img src={g} className=" w-2/4 h-2/4 p-10 absolute z-0 rounded-xl border-3 border-gray-300 border-dashed hover:border-blue-300" alt="" />}
                        </label>
                        <input className="border-2 border-gray-200 py-2 rounded-xl px-2 mt-2 hidden " onChange={(e) =>{
                             setFileData(Array.from(e.target.files)) 
                        }} id="fild" type="file" name="image" accept="image/*" multiple required />
                </div>
                <div className="flex w-full   ">
                    </div>
                <div className="absolute z-1 flex flex-wrap gap-2 mb-4">
                    {fileData.length>0 && 
                    fileData.map((file, index) => (
                        <img className="w-75 h-50 rounded-md mt-4 mx-auto" key={index} src={URL.createObjectURL(file)} alt={`preview ${index}`} width="100" />
                    ))                 
                    }
                </div>   
            </div>
        </section>
        </>
    );
}