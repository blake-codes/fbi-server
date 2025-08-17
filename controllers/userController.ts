import { User } from "../models/User";
import { Report } from "../models/Report";

export const getUserById = async (req: any, res: any) => {
  const { userId } = req.params;
  try {
    const user = await User.findOne({ _id: userId });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: "Error logging in" });
  }
};

export const getAllUsers = async (req: any, res: any) => {
  try {
    const users = await User.find({ username: { $ne: "admin" } });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error });
  }
};

export const updateUserProfile = async (req: any, res: any) => {
  const { userId } = req.params;
  const updateData = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!Object.keys(updateData).length) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });

    return res.status(200).json(updatedUser);
  } catch (err) {
    console.error("Error updating user profile:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const updateUserPassword = async (req: any, res: any) => {
  const { userId } = req.params;
  const { currentPassword, newPassword } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (user.password !== currentPassword) {
      return res.status(404).json({ message: "Current password is incorrect" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { password: newPassword } }, // Corrected update object
      { new: true } // Ensure it returns the updated document
    );

    return res.status(200).json(updatedUser);
  } catch (err) {
    console.error("Error updating user password:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const makeReport = async (req: any, res: any) => {
  const { name, email, title, details } = req.body;

  try {
    if (!name || !email || !title || !details) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const newReport = new Report({
      name,
      email,
      title,
      details,
    });

    await newReport.save();

    return res.status(201).json({
      message: "Report submitted successfully.",
    });
  } catch (error) {
    console.error("Error making report:", error);
    return res.status(500).json({ error: "Error submitting report." });
  }
};

export const getReports = async (req: any, res: any) => {
  try {
    const reports = await Report.find();
    return res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error });
  }
};

export const getReportById = async (req: any, res: any) => {
  const { reportId } = req.params;
  try {
    const report = await Report.findOne({ _id: reportId });
    if (!report) {
      return res.status(401).json({ message: "Report not found" });
    }

    res.status(200).json(report);
  } catch (err) {
    res.status(500).json({ error: "Error getting report" });
  }
};

export const deleteReport = async (req: any, res: any) => {
  const { reportId } = req.params;

  try {
    const deletedReport = await Report.findByIdAndDelete(reportId);
    if (!deletedReport) {
      return res.status(404).json({ message: "Report not found" });
    }

    return res.status(200).json({ message: "Report deleted successfully" });
  } catch (err) {
    console.error("Error deleting report:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
