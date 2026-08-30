require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json())
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) =>{

    res.json({
        message: 'Backend funcionando bien'
    })
})
const products = [
        {
            id: 1,
            name: "Notebook",
            category: "technology",
            price: 1200
        },
        {
            id: 2,
            name: "Mouse",
            category: "technology",
            price: 200
        }
    ]

app.post('/products' , (req, res) => {
    const { name, category, price} = req.body;
    
    

    const newProduct = {
        id: products.length +1,
        name,
        category,
        price
    }
    console.log(newProduct)

    products.push(newProduct);
    res.status(201).json(products)
})
//GET POST PATCH DELETE


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})