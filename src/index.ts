import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, World! from Express!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log('Hello, World! (printed to console)');
});