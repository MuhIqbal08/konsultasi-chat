import express from "express";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import { adminOnly, verifyUser } from "../middleware/AuthUser.js";
import { createAdmin, getAdmin, getAdminById, updateAdmin } from "../controllers/Admin.js";

dotenv.config();

const adminRoute = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/pictures/");
  },
  filename: (req, file, cb) => {
    cb(
      null,
      path.parse(file.originalname).name +
        "-" +
        Date.now() +
        path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage: storage });

adminRoute.get("/admin", verifyUser, adminOnly, getAdmin);
adminRoute.get("/admin/:id", verifyUser, adminOnly, getAdminById);
adminRoute.post("/admin", upload.single("profilePicture"), createAdmin);
adminRoute.patch(
  "/admin/:id",
  upload.single("profilePicture"),
  verifyUser,
  adminOnly,
  updateAdmin
);

export default adminRoute;
