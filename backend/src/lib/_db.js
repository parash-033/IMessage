const mongoose = require("mongoose");
// Uniform Resource Identifier = uri

exports.connectDb = async () => {
  try {
    const mongo_Uri = process.env.MONGO_URI;

    if (!mongo_Uri) {
      throw new Error("Mongo uri is not valid");
    }

    const conn = await mongoose.connect(mongo_Uri);
    console.log("database successfully connected", conn.connection.host);
  } catch (error) {
    console.error("error while connecting to db", error.message);
    process.exit(1);
    // 1 mean failed, 0 mean success; default is 0
  }
};

// exports.connectDb;
