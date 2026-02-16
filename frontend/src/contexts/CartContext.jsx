import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({children}){
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        async function fetchCartCount(){
            try {
                const response = await fetch(`http://localhost:8080/api/cart/getnumbers`);
            if(!response.ok){
                console.error(response.status);
            }
            const data = await response.json();
            return setCartCount(data.data);
            } catch (error) {
                console.error("Error: ", error);
            }
        }
        fetchCartCount();
    },[])
    return (
        <CartContext.Provider value={{cartCount, setCartCount}}>
            {children}
        </CartContext.Provider>
    )
}