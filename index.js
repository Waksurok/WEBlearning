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
const fs = require('fs')

let server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
    
    if(req.url == '/'){
            fs.createReadStream('./templates/index.html').pipe(res)
    }
    else if(req.url == "/about"){
        fs.createReadStream('./templates/about.html').pipe(res)
    }
    else {
        fs.createReadStream('./templates/error.html').pipe(res)
    }
})
const PORT = 3000
const HOST = 'localhost'

server.listen(PORT, HOST, () => {
        console.log(`Server is run: http://${HOST}:${PORT}`);
})