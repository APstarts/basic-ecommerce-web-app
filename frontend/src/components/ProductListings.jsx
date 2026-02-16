import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react'
import { Link } from 'react-router-dom';

function ProductListings() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const apiUrl = 'http://localhost:8080/api/allproducts';
        async function fetchProducts(apiUrl) {
            try {
                const response = await fetch(apiUrl);
                if(!response.ok) {
                    console.log("Error: ", response.status);
                    return;
                }
                const data =  await response.json();
                setProducts(data);
            } catch (error) {
                console.error("fetching error: ", error);
            }
        }

        fetchProducts(apiUrl);
    }, [])

    return (
        <div className='flex gap-2'>
            {products.map(item => (
                <Link to={`/product/${item.id}`}>
                    <div key={item.id} className='flex flex-col justify-center gap-5 p-2 shadow-xl rounded-xl cursor-pointer hover:scale-110 duration-300'>
                        <img src={item.imagePath} alt={item.title} className='h-60 w-48 object-fill' />
                        <span>{item.title}</span>
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default ProductListings