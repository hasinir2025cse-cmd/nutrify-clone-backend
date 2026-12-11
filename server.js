const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || process.env.port || 4000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to Atlas Database"))
    .catch((err) => console.error("Database Connection Error:", err.message));
