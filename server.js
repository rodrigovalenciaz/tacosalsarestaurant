const express = require('express');
const app = express();

app.use(express.json());

let orders = [];

app.post('/order', (req, res) => {
    const order = req.body;
    orders.push(order);
    res.send("Order recieved!");
});

app.get('/orders', (req, res) => {
    res.json(orders);
});

app.listen(5500, () => {
    console.log("Server running on port 5500");
});