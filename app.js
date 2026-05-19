const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views/pages');

app.use(express.static('assets'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.redirect('/login');
});

app.post('/login', (req, res) => {
    res.redirect('/home');
});

app.get('/home', (req, res) => {
    res.render('index', { usuario: 'Olivia' });
});

app.get('/products', (req, res) => {
    res.render('product', { usuario: 'Olivia' });
});

app.get('/cart', (req, res) => {
    res.render('cart', { usuario: 'Olivia' });
});

app.get('/checkout', (req, res) => {
    res.render('checkout', { usuario: 'Olivia' });
});

app.get('/login', (req, res) => {
    res.render('login', { usuario: null });
});

app.get('/register', (req, res) => {
    res.render('register', { usuario: null });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});