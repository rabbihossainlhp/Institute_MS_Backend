const express = require('express');
const morgan = require('morgan');

const app = express();
app.use(morgan('dev'));


const PORT = process.env.PORT || 5000;

app.get("/",(req,res,next)=>{
    res.send("Welcome to Institute Management System Server");
})


app.listen(PORT,()=>{
    console.log(`Server is running on  http://localhost:${PORT}`);
})


