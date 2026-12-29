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
app.get('/users/:username/:userID', (req,res) => {
    let data = {username: req.params.username, userID:req.params.userID}
    res.render('user', data)
})

const PORT = 3000
const HOST = 'localhost'

app.listen(PORT, (req, res) => {
    console.log(`server URL: http://${HOST}:${PORT}`);
})