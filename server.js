const express = require('express');
const hbs = require('express-handlebars');
const path = require('path');

const app = express();

app.engine('hbs', hbs({
  extname: 'hbs',
  layoutsDir: path.join(__dirname, '/views/layouts'),
  defaultLayout: 'main.handlebars',
}));
app.set('view engine', 'hbs');

app.use(express.static(path.join(__dirname, '/public')));

app.use('/user', (req, res) => {
  res.render('login');
});

app.get(['/', '/home'], (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.get('/info', (req, res) => {
  res.render('info', { layout: 'dark.handlebars' });
});

app.get('/history', (req, res) => {
  res.render('history');
});

app.get('/hello/:name', (req, res) => {
  res.render('hello', { name: req.params.name });
});

app.use((req, res) => {
  res.status(404).render('404');
});

app.listen(8000, () => {
  console.log('Server is running on port: 8000');
});
