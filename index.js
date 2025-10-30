
const express = require('express');
const app = express();
app.use(express.json());
app.get('/api/products', (req,res)=>{res.json([]);});
app.listen(4000, ()=>console.log('backend running'));
