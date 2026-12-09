const express = require('express');
const app = express();

//allow json request body
app.use(express.json());

// app.use((req,res,next)=>{
//     console.log("Middleware executed!");
//     next();
// })
app.use((req, res, next) => {

    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Time:", new Date());

    next();
});

const checkApiKey =  (req,res,next)=>{
    const apiKey = req.headers['x-api-key'];
    if(apiKey !== 'my-secret-api-key'){
        return res.status(401).json({
            message: "Unauthorized access"
        });
    }
    next();
} ;

app.get('/',(req,res)=>{
    res.send('Hello from express');
});

app.get('/admin', checkApiKey, (req,res)=>{
    res.json({
        message: "Welcome to the admin panel"
    });
});
 
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})