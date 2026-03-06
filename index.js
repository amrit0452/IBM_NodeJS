const express = require('express')
require('dotenv').config();

const app = express();

app.get('/', (req, res) => {
    res.json({message : 'Hello, World! How are you'})
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
