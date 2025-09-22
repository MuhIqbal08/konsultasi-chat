import express from 'express'
import dotenv from 'dotenv'
import { adminOnly, verifyUser,  } from '../middleware/AuthUser.js'
import { createDokter, deleteDokter, getDokter, getDokterById, getDokterBySpesialist, updateDokter } from '../controllers/Dokter.js'
import multer from 'multer'
import path from 'path'
dotenv.config()

const dokterRoute = express.Router()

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

dokterRoute.get('/dokter', verifyUser, adminOnly, getDokter)
dokterRoute.get('/dokter/spesialist/:spesialistId', verifyUser, getDokterBySpesialist)
dokterRoute.get('/dokter/:id', verifyUser, getDokterById);
dokterRoute.post('/dokter', verifyUser,upload.single("profilePicture"),  adminOnly, createDokter);
dokterRoute.patch('/dokter/:id', verifyUser, upload.single("profilePicture"), updateDokter);
dokterRoute.delete('/dokter', verifyUser, adminOnly, deleteDokter);

export default dokterRoute