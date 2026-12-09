// const http = require('http');

// const server = http.createServer((req,res)=>{
//  res.end('Hello World how u doing');
// });

// const server = http.createServer((req,res)=>{
//     if(req.url === '/'){
//         res.end('Hello World how u doing');
//     }else if(req.url === '/users'){
//         res.end('user endpoint');
//     }else if(req.url === '/products'){
//         res.end('products endpoint');
//     }else if(req.url === '/about'){
//         res.end('about endpoint');
//     }else{
//         res.statusCode = 404;
//         res.end('404 Not Found');
//     }
// })

// server.listen(3000,()=>{
//  console.log('Server is running on port 3000');
// })

// console.log("Hello from Node.js");

// const name = "Arshad";
// const age = 25;

// console.log(`My name is ${name} and I am ${age} years old.`);

///express

const express = require ('express');
const app = express();

// app.get('/',(req, res)=>{
//     res.send('Hello from express');
// });

// app.get('/users',(req,res)=>{
//     res.json([
//         {id:1, name:'John', age:30},
//         {id:2, name:'Jane', age:25},
//         {id:3, name:'Bob', age:35}
//     ]);
// })

//allow json request body
app.use(express.json());

let users = [{
    id: 1, name: 'John',
    age: 30     
},{
    id: 2, name: 'Jane',
    age: 25
},{
    id: 3, name: 'Bob',
    age: 35     }
]
app.get('/users',(req,res)=>{
    res.json(users);
});

app.get('/users/:id',(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);

    if(!user){
        return res.status(404).json({message: 'User not found'});
    }

    res.json(user);
})

// POST - Create user

app.post('/users',(req,res)=>{
    const newUser = {
        id : users.length +1,
        name: req.body.name,
        age: req.body.age
    }
    users.push(newUser);
    res.status(201).json(newUser);  
});

// PUT - Update user

app.put('/users/:id',(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);

    if(!user){
        return res.status(404).json({message: 'User not found'});
    }

    user.name = req.body.name;
    user.age = req.body.age;

    res.json(user);
})

// DELETE - Delete user
app.delete('/users/:id',(req,res)=>{
    const id = Number(req.params.id);
    const userIndex = users.find(u => u.id === id);

    if(!userIndex){
        return res.status(404).json({message: 'User not found '});
    }
    users = users.filter((u) => u.id !== id);
    res.json({
    message: "User deleted successfully",
  });
});

app.listen(3000,()=>{
     console.log("Server running on http://localhost:3000");
})