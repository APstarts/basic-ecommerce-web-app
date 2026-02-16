import express from 'express';
import axios from 'axios';

const router = express.Router();


//request and response to get all the products
router.get('/allproducts', async (req,res)=> {
    try {
        const response = await axios.get("http://localhost:3000/products");
        return res.status(200).json(response.data);
    } catch (error) {
        res.status(500).json({message: `server error: ${error}`});
    }
});


//request and response to get the details of particular product
router.get('/products/:id', async (req, res)=> {
    const id = req.params.id;
    try {
        const response = await axios.get(`http://localhost:3000/products/${id}`);
        return res.status(200).json(response.data);
    } catch (error) {
        res.status(500).json({message: `Server error: ${error}`});
    }
});

export default router;