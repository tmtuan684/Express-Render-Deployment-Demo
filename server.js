const express = require('express');
const app = express();

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Welcome to my first application that I deployed on remote server');
})

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
})