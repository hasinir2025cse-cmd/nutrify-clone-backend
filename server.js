const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./app');

const PORT = process.env.port || 4000;

// Connect to Database and Start Server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to Database");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("Database Connection Failed:", err);
    });
