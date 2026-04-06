// app.js
const express = require('express');
const os = require('os');

const app = express();
const port = 4000;

// Root route
app.get('/', (req, res) => {
  const hostname = os.hostname();
  res.send(`Version2: Hello World! Server hostname: ${hostname}\n`);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
