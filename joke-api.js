const express = require('express');
const app = express();
const port = 3010;
const jokes = require('./Jokes.json');
const path = require('path');
const root = path.join(__dirname, 'public');

app.use(express.static(root));

app.get('/api/v1/random-joke', (req, res) => {
    res.json(jokes[Math.floor(Math.random() * jokes.length)]);
});


app.get('/', (req, res) => {
    res.sendFile('index.html', {root});
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

