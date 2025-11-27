const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
require('./db'); // connects mongoose

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json()); // body parser

// routes
const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

// health
app.get('/', (req, res) => res.send({ status: 'ok', message: 'User API running' }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:5000`);
});
