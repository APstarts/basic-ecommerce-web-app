import express from 'express';
import axios from 'axios';

const router = express.Router();


//get all items in cart
router.get('/cart', async (req, res) => {
    try {
        const response = await axios.get(`http://localhost:3000/cart`);
        const data = await response.data;
        console.log(data);
        return res.status(200).json(data);
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({message: `Server error: ${error}`});
    }
})

//add to cart logic
router.post('/cart/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const productResponse = await axios.get(`http://localhost:3000/products/${id}`);
        const product = await productResponse.data;
        if (!product) {
            return res.status(404).json({message: "Product not found."});
        }
    
        await axios.post(`http://localhost:3000/cart`, product); //adding the product to cart
        await axios.delete(`http://localhost:3000/products/${id}`);//simultaneously removing the product from the inventory
        return res.status(201).json({message: "Product added to the cart"});
    } catch (error) {
        res.status(500).json({message: error});
    }
});


//logic for removing an item from the cart
router.delete('/cart/:id', async (req, res) => {
    const id = req.params.id;
    const productResponse = await axios.get(`http://localhost:3000/cart/${id}`);
    const product = await productResponse.data;
    console.log(product);
    try {
        await axios.delete(`http://localhost:3000/cart/${id}`); //removing the product from the inventory
        await axios.post(`http://localhost:3000/products`,product); //simultaneously adding the product back to inventory
        return res.status(201).json({message: "Cart item removed successfully."});
    } catch (error) {
        console.error("Server error: ", error);
    }
})

router.get('/cart/getnumbers', async (req, res)=> {
    const response = await axios.get(`http://localhost:3000/cart`);
    const data = response.data;
    const length = data.length;
    return res.status(200).json({data: length});
})

export default router;