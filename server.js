const path = require("path")
const bodyParser = require("body-parser");
const express =require("express");


const app = express();



app.use((req,res,next)=>{
  console.log(req.url ,req.method,res.body);

  next()
})

app.use(bodyParser.urlencoded());



app.get("/", (req, res) => {
  res.send("<h2> Welcome to gautam pages</h2>");
});



app.get("/contact-us", (req, res,next) => {
  console.log(req.url,req.method,app.body);
  res.send(`
    <span>please give your data:</span>
     <form action="contact-us" method="POST">
        <input type="text" name="user" placeholder="Enter your name" required /> 
        <br>  <br>
        <input type="text" name="email" placeholder="Enter your email" required /> 
        <br>  <br>
        <input type="submit"/>
     </form>
    
    `);
});



 app.post("/contact-us", (req, res,next) => {
   console.log(res.body);
   res.send("Form submit successfully");
 });

 app.use((req, res,next)  => {
  res.status(404).sendFile(path.join ( __dirname, "view", "404.html"));
 })


const port=3000;
app.listen(port,()=>{
  console.log(`running server on address http://localhost:${port}`)
})
