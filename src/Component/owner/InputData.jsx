
import { TbPasswordFingerprint } from "react-icons/tb";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { ImPriceTags } from "react-icons/im";
import { PiCityFill } from "react-icons/pi";
import { TbCategoryFilled } from "react-icons/tb";
import { FaAddressCard } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
export default function InputData( {title, type, fName, place, getData} ) {   
    return (
        <>
            <label className="font-bold text-gray-500 mb-1">{title}</label>
                <input className="border-2 border-gray-200 py-2 rounded-xl px-2 " onChange={(e) => getData(fName, e.target.value)}
                            type={type} name={fName} placeholder={place} required 
                />
                <span className="relative left-105 bottom-10">{ fName == "name"? <MdDriveFileRenameOutline /> 
                                        : fName == "email" ?<MdOutlineMail /> 
                                        : fName == "address" ? <FaAddressCard /> 
                                        : fName == "city"? <PiCityFill /> 
                                        : fName == "propertyCategory" ? <TbCategoryFilled />
                                        : fName == "password" ?<TbPasswordFingerprint />
                                        :<ImPriceTags />}
                </span>
        </>
    );
}