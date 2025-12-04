import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./src/routes/userRoutes.js";
import employeeRoutes from "./src/routes/employeeRoutes.js";
import { connectDB, sequelize } from "./src/config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/employees", employeeRoutes);

app.get("/", (req, res) => {
  res.send("NodeJS Running");
});

const PORT = process.env.PORT || 5000;
const start = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true });
    console.log("Model synchronized to DB");
    app.listen(PORT, () =>
      console.log(`Server has been started on port ${PORT}`)
    );
  } catch (err) {
    console.error("Failed to start the server:", err);
    process.exit(1);
  }
};

start();
