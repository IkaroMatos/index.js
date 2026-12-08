const express = require('express');
const app = express();
const port = 8080;

app.get('/', (req, res) => {
  res.json({});
});

app.get('/Digimon', (req, res) => {
  res.json({});
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

