const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  // Add Nodemailer logic here to send email to yourself
  res.status(200).send({ message: "Success!" });
});

app.listen(5000, () => console.log('Server running on port 5000'));