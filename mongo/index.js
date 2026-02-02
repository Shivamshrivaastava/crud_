const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", userRoutes);

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
