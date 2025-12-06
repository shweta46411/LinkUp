const express=require('express')//is coming from node modules we are referncin ghte express folder herer
const app=express();//I am creating the instanc eof express application:we are cretaing web server using web server:
app.use("/test",(req, res)=>{
    res.send("Hello from the test")//this function is request handler
})
app.use("/newpage",(req, res)=>{
    res.send("newpage ")//this function is request handler
})
app.use("/",(req, res)=>{
    res.send("home ")//this function is request handler
})


app.listen(3000,()=>{
    console.log("Server is up");
});//we have to pass port herre 

//nodemon is so that it can a