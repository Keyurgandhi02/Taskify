const mongoose = require("mongoose");

const databaseConnection = async () => {
  mongoose
    .connect(
      "mongodb+srv://keyurgandhi1011:Keyur%402000@cluster0.p86xvzs.mongodb.net/",
    )
    .then(() => {
      console.log("Database connected");
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = databaseConnection;
