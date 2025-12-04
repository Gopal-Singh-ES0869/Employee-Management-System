import express from "express";
import {
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeById,
} from "../controllers/employeeController.js";

const employeeRouter = express.Router();
employeeRouter.get("/", getEmployee);
employeeRouter.get("/:id", getEmployeeById);
employeeRouter.post("/", createEmployee);
employeeRouter.put("/:id", updateEmployee);
employeeRouter.delete("/:id", deleteEmployee);

employeeRouter.get("/test", (req, res) => {
  res.json({ message: "Route is working!" });
});

export default employeeRouter;
