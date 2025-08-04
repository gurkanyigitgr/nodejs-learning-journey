const mongoose = require("mongoose");

let instance = null;
class Database {
  constructor() {
    if (!instance) {
      this.mongooseConnection = null;
      instance = this;
    }
    return instance;
  }

  async connect(options) {
    try {
      console.log("Connecting to the database...");
      const db = await mongoose.connect(options.CONNECTION_STRING);

      this.mongooseConnection = db;
      console.log("Database connected successfully");
    } catch (err) {
      console.error("Database connection failed:", err);
      process.exit(1); // db'ye bağlanılamazsa uygulamayı sonlandırır
    }
  }
}

module.exports = Database;
