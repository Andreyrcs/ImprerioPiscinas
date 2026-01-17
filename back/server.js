const express = require('express');
const cors = require('cors');
const { connectDB } = require('../database/connect');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API do Império Piscinas');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});