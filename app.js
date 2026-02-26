
const express = require('express');
const mongoose = require('mongoose');
const ejsMate = require('ejs-mate');
const path = require('path');

const app = express();

app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));

mongoose.connect('mongodb://127.0.0.1:27017/melba-demo')
  .then(() => {
    console.log('Connected to database!');
  })
  .catch((err) => {
    console.log('Unable to connect to database!');
    console.log(err);
  })

app.get('/home', (req, res) => {
  res.render('home');
})

app.get('/contact', (req, res) => {
  res.render('contact');
})

app.get('/history', (req, res) => {
  res.render('history');
})

app.get('/order', (req, res) => {
  res.render('order');
})

app.listen(3000, () => {
  console.log('Listening on port 3000');
})