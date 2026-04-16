const express = require('express');
const app = express();
const port = 80;

app.get('/', (req, res) => {
  res.send('<h1>Hello from Frontend!</h1><p>Talking to backend...</p>');
});

app.listen(port, () => {
  console.log(`Frontend running on port ${port}`);
});
