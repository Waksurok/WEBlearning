const express = require('express')
const fs = require('fs')

const app = express()

app.set('view engine', 'ejs')
app.use(express.urlencoded({extended: false}))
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
app.get('/register', (req, res) => {
    res.render('register')
})
app.get('/login', (req, res) => {
    res.render('login')
})
app.post('/login', (req, res) => {
    return res.redirect('/')
})
app.post('/register', (req, res) => {
    return res.redirect('/')
})
app.post('/check-user', (req, res) => {
    let username = req.body.username
    if(username == ""){
        console.log(username);
        return res.redirect('/')
    }
    else{
        return res.redirect('/users/' + username + '/1')
    }
})
app.use((req, res) => {
    res.render('404', {url: req.originalUrl})
})

const PORT = 3000
const HOST = 'localhost'

app.listen(PORT, (req, res) => {
    console.log(`server URL: http://${HOST}:${PORT}`);
})