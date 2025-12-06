
// import http from "http";
// import { stringify } from "querystring";

// const server = http.createServer((req, res) => {
//    console.log(req.method);
//     if(req.url === '/users'){
//         res.writeHead(200,{"Content-Type":"application/json"});
//         res.end(JSON.stringify({"name":"thub"}))
//     }
//     else{
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("Hello from backend!");
//     }
// });

// server.listen(7007, () => {
//     console.log("Server Running on 7007");
// });

import express from 'express';
const app = express();

app.get('/',(req,res) =>{
   res.send("<h1>Hello</h1>")
})
app.get('/users',(req,res) =>{
   res.json({"name":"thub"})
})

app.listen(7008, ()=> {
    console.log("server running at 7008");
});

