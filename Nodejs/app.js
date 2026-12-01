// console.log("Start");
// // for (let i = 0; i < 50000000000; i++) {}

// setTimeout(() => {
//     console.log("Hello world1...");
// }, 2000)

// setTimeout(() => {
//     console.log("Hello world2...");
// }, 0)

// setTimeout(() => {
//     console.log("Hello world3...");
// })

// Promise.resolve().then(() => {
//     console.log("Calling Promise");
// })

// async function hello() {
//     return "Async";
// }

// const great = hello();
// // console.log (great);

// great.then((result) => {
//     console.log(result);
// })

// console.log("End");

// const fs = require('fs');
// fs.writeFile('Data.txt', 'Node js Content', (data, err) => {
//     console.log("File is created");

// })

// fs.readFile('Data.txt', (req, res) => {
//     if (err) throw new err;
//     res.end
// })

// fs.appendFile('Data.txt', "\n Adding express js", (err, data) => {
//     if (err) throw new err;
//     console.log("Data is updated");
// })

// fs.unlink('Data.txt', () => {
//     console.log("File Deleted..");
// })

// const http = require('http');
// const PORT = 5000;

// const domain = http.createServer((req, res) => {



//     if (req.url === "/home") {
//         res.end("Welcome to Home Page")

//     } else if (req.url === "/contact") {
//         res.end("<h1> Display Contact Page </h1>")
//     }
//     else if (req.url === "/products") {
//         res.writeHead(200, { 'content-type': 'application/js' })
//         const product = [{
//             prod_id: 100,
//             prod_name: 'mobile'

//         },
//     {
//         const product ={
//             prod_id
//         }
//     }



//     ]
//     }

//     else {
//         res.end("404 error page not found")
//     }

// })

// domain.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// })

const express = require('express')
const port = 4000;
const server = express();

server.get('/home', (req, res) => {
    res.status(200).send("Welcome to home page")
})

server.listen(port, () => {
    console.log(`server is running on http://localhost:${port}/`);

})
6