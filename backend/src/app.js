const express = require("express");
const cors = require("cors");
const app = express();

require("dotenv").config();

app.use(cors());
app.use(express.json());

const db = require("./models/index");

async function connectToDatabase() {
  try {
    await db.sequelize.authenticate();
    console.log("Connection has been established successfully.");
    await db.sequelize.sync();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}

connectToDatabase();

/* app.get("/", (req, res) => {
    res.send("Hello, World!");
}) */

app.use("/", require("./routes/index"));


// const userRoutes = require("./routes/userRoutes");
// app.use("/api/users", userRoutes);
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
