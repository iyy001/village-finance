const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth",      require("./routes/auth"));
app.use("/api/functions", require("./routes/functions"));
app.use("/api/donations", require("./routes/donations"));
app.use("/api/paybacks",  require("./routes/paybacks"));

app.get("/", (req, res) =>
  res.json({ message: "Village Finance API running ✅" })
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
