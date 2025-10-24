const express=require("express");
const app=express();
const port=3990;
const bp=require("body-parser");
app.use(bp.urlencoded({extended:true}));
app.get("/",(req, res)=>{
    res.sendFile(__dirname + "/ReggisterForm.html");
})
const connection=mysql.CreateConnection({
    host:'localhost',
    user:'root',
    password:'',
    databasename:'backend'
});
connection.connect((error)=>{
    if(error){
        console.log("error occured on creationg connection to data base");
    }else{
        console.log("db connected");
    }
});
module.exports=connection;
app.post('/login',(req,res)=>{
    const name=req.body.uname;
    const password=req.body.upass;
    const location=req.body.ulocation;
    const role=req.body.urole;

const insert="INSERT INTO `users` VALUES(uname=?, upass=?, ulocation=?, urole=?)";

insert.query(insert, [name, password, location, role],(error)=>{
    if(error){
        console.log('error');
    }else{
        console.log('data recorded');
      }

})
})
app.listen(port,()=>{
    console.log(`http://localhost:${port}/`);
});