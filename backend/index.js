import express from 'express';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import cors from 'cors';

const app = express();
const PORT = 8080

//middlewares
app.use(express.json()); //middleware to parse json request bodies
app.use(express.urlencoded({extended: true})); //middleware to parse url-encoded request bodies
app.use(express.static('public'));
app.use("/images", express.static("public/images"));
app.use(cors());

//Routes
app.use('/api', productRoutes);
app.use('/api', cartRoutes);

app.listen(PORT, (req, res)=> {
    console.log(`Server running at Port: ${PORT}`);
});

