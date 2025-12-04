// import mongoose from "mongoose";

// export const connectDB = async (mongoUri) => {
//   try {
//     await mongoose.connect(mongoUri); 
//     console.log("MongoDB connected");
//   } catch (err) {
//     console.error("MongoDB connection error:", err.message);
//     throw err;
//   }
// };

import { Sequelize } from "sequelize"; 
import dotenv from "dotenv"
dotenv.config();

const connectionString = process.env.DATABASE_URL || process.env.PG_URI;

export const sequelize = new Sequelize(connectionString, {
  dialect: "postgres",
  logging:false,
});

export const connectDB = async ()=>{
  try {
    await sequelize.authenticate();
    console.log("Postgres connected");
  } catch (err) {
    console.error("PGsql connection error:", err.message);
    throw err;
  }
};
