import express from "express";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import {
  createPasien,
  deletePasien,
  getPasien,
  getPasienById,
  updatePasien,
} from "../controllers/Pasien.js";
import { adminOnly, verifyUser } from "../middleware/AuthUser.js";

dotenv.config();

const pasienRoute = express.Router();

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

pasienRoute.get("/users", verifyUser, adminOnly, getPasien);
pasienRoute.get("/users/:id", verifyUser, getPasienById);
pasienRoute.post("/users", upload.single("profilePicture"), createPasien);
pasienRoute.patch(
  "/users/:id",
  upload.single("profilePicture"),
  verifyUser,
  updatePasien
);
pasienRoute.delete("/users/:id", verifyUser, adminOnly, deletePasien);

export default pasienRoute;
