import { useState } from 'react'
import { ShoppingBagIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

function Navbar() {
    const [show, SetShow] = useState(false);
    const {cartCount} = useContext(CartContext);
    console.log(cartCount);
    const location = useLocation();
    const pathName = location.pathname;
    console.log(pathName)
    function showDropDown(){
        return SetShow((prev) => !prev);
    }

  return (
    <div className='flex items-center justify-end h-10 border-gray-300 shadow-md p-5 bg-black text-white'>
        {/* navbar-list container */}
        <div className='flex gap-5 mx-5 items-center'>
            <ul className='flex gap-5'>
                <li className=' p-1 rounded-xl cursor-pointer'><Link to="/">Home</Link></li>
                <li className={` p-1 rounded-xl relative cursor-pointer ${(pathName == "/smartphones" || pathName == "/laptops")? "bg-orange-600 text-white" : ""} `} onClick={showDropDown}>Categories</li>
                <div className={`absolute top-7 right-15 p-3 rounded-xl shadow-xl ${show ? "visible": "hidden"}`}>
                    <ul className='flex flex-col gap-2'>
                        <li className='hover:bg-orange-600 p-2 rounded-xl hover:text-white hover:cursor-pointer' onClick={showDropDown}><Link to="/smartphones">Smartphones</Link></li>
                        <li className='hover:bg-orange-600 p-2 rounded-xl hover:text-white hover:cursor-pointer' onClick={showDropDown}><Link to="/Laptops">Laptops</Link></li>
                    </ul>
                </div>
            </ul>
            <Link to="/cart" >
                <div className='relative'>
                    <ShoppingBagIcon className='cursor-pointer' strokeWidth={1}/>
                    {cartCount > 0 && 
                        <span className='absolute top-0 right-0 rounded-full h-2 w-2 bg-orange-600'></span> 
                    }
                </div>
            </Link>
        </div>
    </div>
  )
}

export default Navbar;