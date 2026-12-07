const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(' THIS IS HOME PAGE');
});
app.get('/about', (req, res) => {
    res.send
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});