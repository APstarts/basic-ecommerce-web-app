import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom";
import { CartContext } from "../contexts/CartContext";
import { useContext } from "react";

function ProductInfo() {
    const {setCartCount} = useContext(CartContext);
    const navigate = useNavigate();
    const {id} = useParams();
    const [product, setProduct] = useState([]);
    useEffect(() => {
        async function fetchProductInfo(id){
            try {
                const response = await fetch(`http://localhost:8080/api/products/${id}`);
                if (!response.ok){
                    console.error("Error: ", response.status);
                    return;
                }
                const data = await response.json();
                console.log(data);
                setProduct(data);
            } catch (error) {
                console.error(error);
                return;
            }
        }
        fetchProductInfo(id);
    },[id])
    async function addToCart(){
        try {
            const response = await fetch(`http://localhost:8080/api/cart/${id}`, {method: "POST"});
            if(!response.ok){
                console.error(response.status);
                return;
            }
            const countResponse = await fetch(`http://localhost:8080/api/cart/getnumbers`);
            const countData = await countResponse.json();
            setCartCount(countData.data);
            return navigate("/cart");
        } catch (error) {
            console.error("Error: ", error);
        }
    }
  return (
    <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col gap-2 items-center border border-gray-300 rounded-xl p-5">
            <img src={product.imagePath} alt={product.title} className="h-80 w-64"/>
            <span>{product.title}</span>
            <span>{product.Description}</span>
            <button onClick={addToCart} className="border border-gray-400 p-2 cursor-pointer hover:shadow-xl duration-300 rounded-xl">Add to cart</button>
        </div>
    </div>
  )
}

export default ProductInfo