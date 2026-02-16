import { useState } from 'react';
import { useEffect } from 'react'
import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const {setCartCount} = useContext(CartContext);
    useEffect(() => {
        const url = 'http://localhost:8080/api/cart';
        async function fetchCart(){
            try {
                const response = await fetch(url);
                if(!response.ok){
                    console.error(response.status);
                    return;
                }
                const data = await response.json();
                return setCartItems(data);
            } catch (error) {
                console.error("Error: ", error);
            }
        }
        fetchCart(url);
    },[])

    async function removeItem(id){
        try {
            const response = await fetch(`http://localhost:8080/api/cart/${id}`, {method: "DELETE"});
            if(!response.ok){
                console.error("Error: ", response.status);
                return;
            }
            setCartItems(prevItems => prevItems.filter(item => item.id !== id))
            const countResponse = await fetch(`http://localhost:8080/api/cart/getnumbers`);
            const countData = await countResponse.json();
            setCartCount(countData.data);
        } catch (error) {
            console.error("Error: ", error);
        }
    }
  return (
    <div className='min-h-screen mx-5'>
        <div>
            <span className='text-4xl'>Your cart items</span>
            <div className='flex justify-center flex-col items-center'>
                {cartItems.length > 0 ? cartItems.map(item => (
                    <div key={item.id} className='my-5 grid grid-cols-[3fr_1fr] border-b border-gray-300 w-2xl items-center'>
                        <span>{item.title}</span>
                        <button onClick={() => removeItem(item.id)} className='border border-gray-200 m-2 hover:cursor-pointer hover:shadow-xl rounded-xl'>Remove</button>
                    </div>
                )): 
                <span>No cart items as of now.</span>
                }
            </div>
        </div>
    </div>
  )
}

export default Cart