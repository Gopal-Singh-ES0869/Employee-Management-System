import User from "../models/User.js";

export const getUsers = async (req, res, next) => {
  try {
    const users = await User.findAll(); // all rows
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res
        .status(400)
        .json({ success: false, message: "Name and email required" });

    const existing = await User.findOne({ where: { email } });
    if (existing)
      return res
        .status(400)
        .json({ success: false, message: "Email already exists" });

    const newUser = await User.create({ name, email });
    res.status(201).json({ success: true, data: newUser });
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, email } = req.body;
    if (!name || !email)
      return res
        .status(400)
        .json({ success: false, message: "Name and email required" });

    const user = await User.findByPk(id);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    user.name = name;
    user.email = email;
    await user.save();
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await User.destroy({ where: { id } }); 
    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    next(err);
  }
};
