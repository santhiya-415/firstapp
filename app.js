// app.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 400;

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Handle calculation
app.post('/calculate', (req, res) => {
  const num1 = parseFloat(req.body.num1);
  const num2 = parseFloat(req.body.num2);
  const operator = req.body.operator;
  let result;

  switch(operator) {
    case '+': result = num1 + num2; break;
    case '-': result = num1 - num2; break;
    case '*': result = num1 * num2; break;
    case '/': result = num2 !== 0 ? num1 / num2 : 'Error: Division by zero'; break;
    default: result = 'Invalid operator';
  }

  res.send(`<h1>Result: ${result}</h1><a href="/">Go Back</a>`);
});

app.listen(port, () => {
  console.log(`Calculator app listening at http://localhost:${port}`);
});