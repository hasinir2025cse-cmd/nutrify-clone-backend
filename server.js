const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || process.env.port || 4000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to Atlas Database");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database Connection Error:", err);
        process.exit(1);
    });
