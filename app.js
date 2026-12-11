const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const foodRoutes = require('./routes/foodRoutes');
const trackRoutes = require('./routes/trackRoutes');

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors());

app.get('/', (req, res) => {
    res.send("Nutrify Backend Architecture API is Live!");
});

app.use('/api/users', userRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/track', trackRoutes);

module.exports = app;
