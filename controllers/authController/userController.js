import bcrypt from "bcrypt";
import User from "../../models/authModels/User.js";
import { createCrudController } from "../../utils/crudFactory.js";

const userCrudController = createCrudController(User, {
  resourceName: "User",
  selectFields: "name email role phone createdAt updatedAt isDeleted deletedAt",
  searchFields: ["name", "email", "phone", "role"],
  defaultSort: { createdAt: -1 },
});

export const getAllUsers = userCrudController.getAll;
export const getUserById = userCrudController.getById;
export const updateUser = userCrudController.update;
export const softDeleteUser = userCrudController.softDelete;
export const restoreUser = userCrudController.restore;
export const permanentDeleteUser = userCrudController.permanentDelete;

export const createUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body || {};

    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, password, and phone.",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || "user",
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully.",
      user,
    });
  } catch (error) {
    console.error("Error creating user:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
