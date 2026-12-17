const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const page = (name) => (req, res) => {
  fs.readFile(path.join(__dirname, 'pages', name), 'utf8', (error, html) => {
    if (error) return res.status(500).send('Unable to load page');
    res.type('html').send(html);
  });
};
app.get('/', page('index.html'));
app.get('/about', page('about.html'));
app.get('/contact', page('contact.html'));
app.use((req, res) => res.status(404).send('<h1>404 - Page not found</h1>'));
app.listen(process.env.PORT || 3000, () => console.log('Server: http://localhost:3000'));
