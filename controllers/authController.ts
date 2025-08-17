import { User } from "../models/User";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const SECRET_KEY = process.env.SECRET_KEY || "jdueusjs";

export const login = async (req: any, res: any) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ _id: user._id, username }, SECRET_KEY, {
      expiresIn: "1h",
    });

    res.status(200).json({ ...user.toObject(), token });
  } catch (err) {
    res.status(500).json({ error: "Error logging in" });
  }
};

export const createAccount = async (req: any, res: any) => {
  const { name, email, username, password } = req.body;

  try {
    // Validate required fields
    if (!name || !email || !username || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists." });
    }

    // Check if username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: "Username already exists." });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      email,
      username,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Account created successfully.",
      username: newUser.username,
    });
  } catch (error) {
    console.error("Error creating account:", error);
    return res.status(500).json({ error: "Error creating account." });
  }
};

export const healthCheck = async (req: any, res: any) => {
  res.status(200).json({ status: true });
};

export const deleteUser = async (req: any, res: any) => {
  try {
    const { userId } = req.params;
    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting user" });
  }
};
