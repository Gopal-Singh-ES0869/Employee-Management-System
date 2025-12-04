import Employee from "../models/Employee.js";

export const getEmployee = async (req, res, next) => {
  try {
    const employees = await Employee.findAll();
    res.json({ success: true, data: employees });
  } catch (err) {
    next(err);
  }
};

export const getEmployeeById = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Employee ID is required",
      });
    }

    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }
    res.json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
};

export const createEmployee = async (req, res, next) => {
  try {
    const { username, name, email, phone, company, website } = req.body;
    if (!name || !email)
      return res
        .status(400)
        .json({ success: false, message: "Name and email required" });

    const existing = await Employee.findOne({
      where: { email, username, phone },
    });
    if (existing)
      return res
        .status(400)
        .json({ success: false, message: `${where} already exists` });

    const newEmployee = await Employee.create({
      username,
      name,
      email,
      phone,
      company,
      website,
    });
    res.status(201).json({ success: true, data: newEmployee });
  } catch (err) {
    next(err);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { username, name, email, phone, company, website } = req.body;
    if (!name || !email)
      return res
        .status(400)
        .json({ success: false, message: "Name and email required" });
    if (!username)
      return res
        .status(400)
        .json({ success: false, message: "Username required" });

    const employee = await Employee.findByPk(id);
    if (!employee)
      return res
        .status(404)
        .json({ success: false, message: "Employee not found" });

    employee.username = username;
    employee.name = name;
    employee.email = email;
    employee.phone = phone;
    employee.company = company;
    employee.website = website;
    await employee.save();

    res.json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await Employee.destroy({ where: { id } });
    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "Employee not found" });
    res.json({ success: true, message: "Employee deleted" });
  } catch (err) {
    next(err);
  }
};
