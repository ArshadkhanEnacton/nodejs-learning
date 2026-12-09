const express = require('express');
const app = express();



app.get('/test-error',( req, res, next)=>{
    const error = new Error("Something went wrong");
    error.status = 500;
    next(error);
})
app.get('/',(req,res)=>{
    res.send('Hello from express');
});
// Centralized error handling middleware
app.use((err, req, res, next) => {

    console.log("Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });

});
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})