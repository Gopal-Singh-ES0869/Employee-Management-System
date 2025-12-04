import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Employee = sequelize.define(
  "Employee",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { notEmpty: true },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true, notEmpty: true },
    },
    phone: {
      type: DataTypes.BIGINT,
      allowNull: false,
      validate: {
        notEmpty: true,
        isNumeric: true,
        len: [10, 10],
      },
    },
    company: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    website: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true, isUrl: true },
    },
  },
  {
    tableName: "employee",
  }
);

export default Employee;
