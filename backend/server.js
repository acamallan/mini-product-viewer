import express from 'express';
import cors from 'cors';

import productsRoute from './routes/productsRoute.js'

const PORT = 5000;
const app = express();
app.use(cors());
app.use(express.json());

const MOCK_TOKEN = "123456-token";

// Auth Middleware
// app.use((req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1];
//   if (token !== MOCK_TOKEN) {
//     return res.status(401).json({ message: "Unauthorized" });
//   }
//   next();
// });

// Routes
app.use("/api/products", productsRoute);
//  app.get('/api/products', (req, res) => {
//    res.json(products);
//  });

//  app.get('/api/products/:id', (req, res) => {
//    const product = products.find(p => p.id === req.params.id);
//    if (!product) return res.status(404).json({ message: "Not found" });
//    res.json(product);
//  });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});