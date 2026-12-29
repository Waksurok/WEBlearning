const express = require('express')

const app = express()

app.set('view engine', 'ejs')
app.use(express.static('public'))

app.get('/', (req,res) => {
    res.render('index')
})
app.get('/about', (req,res) => {
    res.render('about')
})

const PORT = 3000
const HOST = 'localhost'

app.listen(PORT, (req, res) => {
    console.log(`server URL: http://${HOST}:${PORT}`);
})