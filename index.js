// const my_math = require('./my_math')

// let num1 = my_math.add1(10, 10)
// let num2 = my_math.minus1(10, 1)
// console.log(`${num1}, ${num2}`);

// const fs = require('fs')

// let res = fs.readFileSync('some.txt', 'utf-8')

// console.log(res);

// fs.writeFileSync('some.txt', res + '\n HelloWorld!!')

// fs.mkdir('txt-files', () =>{
//     fs.writeFile('./txt-files/some.txt', 'Hello', () => {})
// })

// fs.unlink('./txt-files/some.txt', () => {
//     fs.rmdir('./txt-files', () => { })
// })

const http = require('http')

let server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
    res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Node JS</title>
</head>
<body>
    <h1>Hello Node JS</h1>
</body>
</html>
        `)
})
const PORT = 3000
const HOST = 'localhost'

server.listen(PORT, HOST, () => {
        console.log(`Server is run: http://${HOST}:${PORT}`);
})