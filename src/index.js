import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Demo products
let products = [];

app.get('/api/seed', (req, res) => {
  products = [
    { name: "iPhone 15 Pro", price: 999, stock: 20 },
    { name: "MacBook Pro 16-inch", price: 2499, stock: 10 },
    { name: "iPad Pro 12.9", price: 1199, stock: 15 },
    { name: "Apple Watch Ultra", price: 799, stock: 25 },
    { name: "AirPods Pro 2", price: 249, stock: 40 }
  ];
  return res.json({ message: "Database seeded", products });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
