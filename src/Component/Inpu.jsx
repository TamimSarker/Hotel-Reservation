export default function Inpu ({text, type, placeholder}){

   
    return(
        <>
        <div className="flex flex-col gap-2 m-2 w-2/3 lg:w-1/3 ">
            <label className="font-bold text-slate-600" htmlFor={text}>{text}</label>
            <input className="border-b-2 border-black py-2 outline-none" id={text} type={type} placeholder={placeholder} /> 
        </div>
        </>
    )
}