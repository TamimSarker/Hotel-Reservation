
export default function So({text, data ,children}) {
  return (
    <>
        <div className="flex flex-col items-center my-5 p-5 ">
            
            <div className="h-10 w-10 bg-slate-400 rounded-full flex justify-center items-center">
                {children }
            </div>
            <p>{text}</p>
            <p>{data}</p>
            
        </div>  
    </>
  )
}