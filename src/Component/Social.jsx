
export default function Social({image, name}) {
  return (

        <div className="flex space-x-2 items-left justify-left">       
                <img className="h-5 w-5" src={image} alt={image} /> 
                <span> <a href="">{ name}</a></span>
        </div>
         

  )
}