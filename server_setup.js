const http= require('http');
const server =http.createServer((req,res) => {
    let a= 10;
    let b=20;
    sum = a+b;
    res.end("sum is :" +sum);
});

server. listen(4000,()=>{
    console.log("server running on http://localhost:4000");
});


