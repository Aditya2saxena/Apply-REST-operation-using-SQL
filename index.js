const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express=require("express");
const app= express();
const path=require("path");
const methodOverride=require( "method-override");


app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'iamreal8709'
});

// let q = "INSERT INTO user (id, username, email, password) VALUES ?";
//  let data=[];
//  for(let i=0;i<=100;i++){
//    data.push(getRandomUser()); // 100 fake users
// }
// try {
// connection.query(q, [data], (err, result) =>
// {
//     if (err) {
//         console.log("Query Error:", err.message);
//         return;
//     }
//     console.log(result);
// });
// }catch(err){
//     console.log(err);
// }

//  connection.end();


// Inserting newdata  by one by one
// let q = "INSERT INTO user (id, username, email, password) VALUES ?";
// let users=[
//    ["1232", "1223_newuserb", "a2bc@gmail.com", "a6bc"],
//     ["1233", "123_newuserc", "abc3gmail.com", "a3bc"],
// ]
// try {
// connection.query(q, [users], (err, result) =>
// {
//     if (err) {
//         console.log("Query Error:", err.message);
//         return;
//     }
//     console.log(result);
// });
// }catch(err){
//     console.log(err);
// }

//  connection.end();
// home route 
app.get("/",(req,res)=>{
  let q=`SELECT count(*) FROM user`;
  try {
    connection.query(q, (err, result) =>{
      if (err) throw err;{
        let count=result[0]["count(*)"];
        res.render("home.ejs",{count});
      }
    });
  }
  catch(err){
    console.log(err);
    res.send(" home -some error in database");
  }

});

// show route
app.get("/user",(req,res)=>{
  let q = `SELECT * from user`;
   try {
    connection.query(q, (err, users) =>{
      if (err) throw err;{
        
        res.render("showuser.ejs",{users});
      }
    });
  }
  catch(err){
    console.log(err);
    res.send(" home -some error in database");
  }
})

// Edit route
app.get("/user/:id/edit",(req,res)=>{
  let {id}=req.params;
  let q =`SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) =>{
      if (err) throw err;{
        let user=result[0];
        res.render("edit.ejs",{user});
      }
    });
  }
  catch(err){
    console.log(err);
    res.send(" home -some error in database");
  }

})

// Update database route
app.patch("/user/:id",(req,res)=>{
  let {id}=req.params;
  let {password:formpassword,username:newUsername}=req.body;
  let q =`SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) =>{
      if (err) throw err;{
        let user=result[0];
        if(formpassword !=user.password){
          res.send("wrong password");
        }
        else{
          let q2=`UPDATE user SET username='${newUsername}'  WHERE id='${id}'`;  
          connection.query(q2,(err, result)=>{
            if(err) throw err;
            res.redirect("/user");
            
          })
        }
      }
    });
  }
  catch(err){
    console.log(err);
    res.send(" home -some error in database");
  }
  
});


app.listen("8080",()=>{
  console.log("server is listenning to port :8080 ")

})
let  getRandomUser=()=> {
  return [
     faker.string.uuid(),
     faker.internet.username(),
     faker.internet.email(),
     faker.internet.password(),
  ];
};