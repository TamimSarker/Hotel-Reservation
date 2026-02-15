import R from '../assets/R.png';
import home from '../assets/home.png';
import cart from '../assets/cart.png';

export default function MidSection (){
    return(
        <div className="w-5/6 mx-auto flex justify-around my-15 text-blue-400">
            <div className='flex flex-col justify-center items-center '>
                <img className='w-15' src={home} alt="" />
                <p>Available houses</p>
                <p>30</p>
            </div>
            <div className='flex flex-col justify-center items-center'>
                <img className='w-15' src={R} alt="" /> 
                <p>Available users</p>
                <p>30</p>
            </div>
            
            <div className='flex flex-col justify-center items-center'>
                <img className='w-15' src={cart} alt="" /> 
                <p>Booked Houses</p>
                <p>30</p>
            </div>
        </div>
    )
}