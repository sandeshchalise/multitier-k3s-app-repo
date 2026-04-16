const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

// Connect to MySQL
const db = mysql.createConnection({
  host: 'mysql',   // service name in K8s
  user: 'root',
  password: 'rootpassword',
  database: 'testdb'
});

app.get('/api', (req, res) => {
  db.query('SELECT NOW() as time', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Hello from Backend!", dbTime: results[0].time });
  });
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
