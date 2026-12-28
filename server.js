const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

app.use(express.json());

app.get('/',(req,res) => {
    res.send("Good Morning From Express JS");
});

app.get('/products', (req,res) => {
    res.json({
        id: 101,
        title : "Wings Of Fire",
        price : 500.00
    });
});

app.post("/products", (req,res) => {
    console.log("New Products : ", req.body);
    res.send("Product is Saved");
});

app.listen(process.env.PORT, (err) => {
    if(!err)
    {
        console.log(`Server Started At Port ${process.env.PORT}`);
    
    }

    else {
        console.log("Server Error : ",err);
    }
})
