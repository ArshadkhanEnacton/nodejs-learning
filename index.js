require("dotenv").config();
console.log("Environment:", process.env.NODE_ENV);

const cors = require("cors");
const logger = require("./utils/logger");

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/v1/authRoutes");
const userRoutes = require("./routes/v1/userRoutes");
const { errorResponse } = require("./utils/response");
const morgan = require("morgan");

const app = express();

app.use(express.json());
logger.info("Application started"); 
const allowedOrigins = [
  "http://localhost:5173",
  "https://mywebsite.com"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  }
}));

// app.use("/auth", authRoutes);
// app.use("/users", userRoutes);

app.use(
  morgan(
    process.env.NODE_ENV === "production"
      ? "combined"
      : "dev",
    {
      stream: {
        write: (message) => logger.http(message.trim())
      }
    }
  )
);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);

// Error middleware must be LAST
app.use((err, req, res, next) => {


  logger.error(err.message, {
  stack: err.stack,
  path: req.originalUrl,
  method: req.method
    });

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(err.errors).map(
        (error) => error.message
      )
    });
  }

  const statusCode = err.statusCode || 500;

  const message =
    process.env.NODE_ENV === "production"
      ? "Something went wrong"
      : err.message || "Internal Server Error";

  return errorResponse(res, statusCode, message);
});

const startServer = async () => {
  try {
    await connectDB();

   const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};

startServer();

// // const http = require('http');

// // const server = http.createServer((req,res)=>{
// //  res.end('Hello World how u doing');
// // });

// // const server = http.createServer((req,res)=>{
// //     if(req.url === '/'){
// //         res.end('Hello World how u doing');
// //     }else if(req.url === '/users'){
// //         res.end('user endpoint');
// //     }else if(req.url === '/products'){
// //         res.end('products endpoint');
// //     }else if(req.url === '/about'){
// //         res.end('about endpoint');
// //     }else{
// //         res.statusCode = 404;
// //         res.end('404 Not Found');
// //     }
// // })

// // server.listen(3000,()=>{
// //  console.log('Server is running on port 3000');
// // })

// // console.log("Hello from Node.js");

// // const name = "Arshad";
// // const age = 25;

// // console.log(`My name is ${name} and I am ${age} years old.`);

// ///express

// const express = require ('express');
// const app = express();

// // app.get('/',(req, res)=>{
// //     res.send('Hello from express');
// // });

// // app.get('/users',(req,res)=>{
// //     res.json([
// //         {id:1, name:'John', age:30},
// //         {id:2, name:'Jane', age:25},
// //         {id:3, name:'Bob', age:35}
// //     ]);
// // })

// //allow json request body
// app.use(express.json());

// let users = [{
//     id: 1, name: 'John',
//     age: 30     
// },{
//     id: 2, name: 'Jane',
//     age: 25
// },{
//     id: 3, name: 'Bob',
//     age: 35     }
// ]
// app.get('/users',(req,res)=>{
//     res.json(users);
// });

// app.get('/users/:id',(req,res)=>{
//     const id = Number(req.params.id);
//     const user = users.find(u => u.id === id);

//     if(!user){
//         return res.status(404).json({message: 'User not found'});
//     }

//     res.json(user);
// })

// // POST - Create user

// app.post('/users',(req,res)=>{
//     const newUser = {
//         id : users.length +1,
//         name: req.body.name,
//         age: req.body.age
//     }
//     users.push(newUser);
//     res.status(201).json(newUser);  
// });

// // PUT - Update user

// app.put('/users/:id',(req,res)=>{
//     const id = Number(req.params.id);
//     const user = users.find(u => u.id === id);

//     if(!user){
//         return res.status(404).json({message: 'User not found'});
//     }

//     user.name = req.body.name;
//     user.age = req.body.age;

//     res.json(user);
// })

// // DELETE - Delete user
// app.delete('/users/:id',(req,res)=>{
//     const id = Number(req.params.id);
//     const userIndex = users.find(u => u.id === id);

//     if(!userIndex){
//         return res.status(404).json({message: 'User not found '});
//     }
//     users = users.filter((u) => u.id !== id);
//     res.json({
//     message: "User deleted successfully",
//   });
// });

// app.listen(3000,()=>{
//      console.log("Server running on http://localhost:3000");
// })