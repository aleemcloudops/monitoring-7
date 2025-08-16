const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.get('/', async (req, res) => {
  try {
    const response = await axios.get('http://backend:5000/api');
    res.send(`<h1>Frontend 🚀</h1><p>Message from backend: ${response.data.message}</p>`);
  } catch (error) {
    res.send(`<h1>Frontend 🚀</h1><p>Error connecting to backend</p>`);
  }
});

app.listen(PORT, () => {
  console.log(`Frontend running on port ${PORT}`);
});
