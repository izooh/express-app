const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT;

const users = [];

app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/users', (req, res) => {
  const user = req.body.userID;
  if (!user) {
    return res.status(400).send({ error: 'userID is required' });
  }
  if (users.includes(user)) {
    return res.status(400).send({ error: 'userID already exists' });
  }


  users.push(user);
  res.status(201).send(user);
});
app.get('/users', (req, res) => {
  res.json({ users });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});