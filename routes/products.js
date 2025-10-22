const express = require('express');
const router = express.Router();

let products = [
  { id: 1, name: 'Laptop', price: 55000 },
  { id: 2, name: 'Headphones', price: 2000 },
];

router.get('/', (req, res) => {
  res.json(products);
});

router.post('/', (req, res) => {
  const newProduct = req.body;
  if (!newProduct.name || !newProduct.price) {
    return res.status(400).json({ message: 'Product name and price are required.' });
  }

  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json({ message: 'Product added successfully!', product: newProduct });
});

module.exports = router;
