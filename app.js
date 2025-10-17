const express = require("express");
const path = require("path");
const app = express();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel=require("./models/user");
const { log } = require("console");



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));





app.get('/',(req,res) => {
    
    res.render("index");

})


app.post('/create',  (req,res) => {
    let{username,email,password,age}=req.body;

    bcrypt.genSalt(10, (err, salt) =>  {
        bcrypt.hash(password,salt, async (err,hash) => {
             let createduser = await userModel.create({
                username,
                email,
                password:hash,
                age
            });



            let token = jwt.sign({email},"jjkenkjnd")
            res.cookie("token",token);

            res.send(createduser)
           
         })



    })


  
})


app.get("/login", function(req,res){
    res.render("login")    

})


app.post("/login",async  function(req,res){
    let user = await userModel.findOne({email:req.body.email})
    if(!user) return res.send("something went wrong...") 

    bcrypt.compare(req.body.password,user.password, function(err,result) {
        if(result){
             let token = jwt.sign({email:user.email},"jjkenkjnd")
             res.cookie("token",token);
             res.send("yes you can login now");
        }
        else {
            res.send("you cant login....")
        }

    })


       

});




app.get("/logout", function(req,res){
    res.cookie("token","");
    res.redirect("/");

})



app.listen(3000)