const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const systemRoutes = require("./routes/systemRoutes");
const authRoutes = require("./routes/authRoutes");
app.use(cors());
app.use(express.json());

app.use("/api/system", systemRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
