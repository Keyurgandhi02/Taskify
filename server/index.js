const express = require("express");
const databaseConnection = require("./database");
const cors = require("cors");

const app = express();
app.use(express.json());

app.use(cors());

// DB connect
databaseConnection();

// Routes
app.use("/api", require("./routes/task.routes"));

app.listen(8000, () => {
  console.log("Port - 8000 connected!!");
});
