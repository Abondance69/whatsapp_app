require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.DB_CLUSTER;
    if (!uri) throw new Error("DB_CLUSTER non défini dans .env");

    await mongoose.connect(uri, {
      dbName: process.env.DB_NAME,
    });

    console.log("✅ MongoDB connecté avec succès !");
  } catch (error) {
    console.error("❌ Erreur de connexion à MongoDB :", error);
    process.exit(1);
  }
};

module.exports = connectDB;
