const express = require('express');
const hbs = require('express-handlebars');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.engine('hbs', hbs({
  extname: 'hbs',
  layoutsDir: path.join(__dirname, '/views/layouts'),
  defaultLayout: 'main.handlebars',
}));
app.set('view engine', 'hbs');

app.use(express.static(path.join(__dirname, '/public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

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

app.post('/contact/send-message', upload.single('projectDesign'), (req, res) => {
  const { author, sender, title, message } = req.body;
  const file = req.file;
  const allowedExtension = file && /\.(png|jpe?g|gif)$/i.test(file.originalname);

  if (author && sender && title && message && allowedExtension) {
    res.render('contact', { isSent: true, fileName: file.originalname });
  } else {
    res.render('contact', { isError: true });
  }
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
