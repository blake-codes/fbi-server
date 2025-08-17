import express from "express";

import {
  deleteReport,
  getAllUsers,
  getReportById,
  getReports,
  getUserById,
  makeReport,
  updateUserPassword,
  updateUserProfile,
} from "../controllers/userController";
import { deleteUser } from "../controllers/authController";

const router = express.Router();
router.get("/reports", getReports);
router.get("/:userId", getUserById);
router.delete("/:userId", deleteUser);
router.put("/:userId", updateUserProfile);
router.put("/:userId/update-password", updateUserPassword);
router.post("/report", makeReport);

router.get("/report/:reportId", getReportById);
router.delete("/report/:reportId", deleteReport);

router.get("/", getAllUsers);

export default router;
