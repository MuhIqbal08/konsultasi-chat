import Admin from "../models/AdminModel.js";
import Dokter from "../models/DokterModel.js";
import Pasien from "../models/PasienModel.js";

export const verifyUser = async (req, res, next) => {
  try {
    let user;
    if (req.session.userId) {
      // Cek apakah sesi memiliki userId
      user = await Pasien.findOne({
        where: {
          uuid: req.session.userId,
        },
      });
    } else if (req.session.dokterId) {
      // Jika tidak, cek apakah sesi memiliki dokterId
      user = await Dokter.findOne({
        where: {
          uuid: req.session.dokterId,
        },
      });
    } else if (req.session.adminId) {
      user = await Admin.findOne({
        where: {
          uuid: req.session.adminId,
        },
      })
    }

    if (!user) {
      return res.status(401).json({ message: 'Mohon login ke akun Anda!' });
    }

    req.userId = user.id;
    req.role = user.role;
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

export const adminOnly = async(req, res, next) => {
    const admin = await Admin.findOne({
        where: {
            uuid: req.session.adminId
        }
    })
    if (!admin) return res.status(404).json({ message: 'Admin tidak ditemukan' });
    if(admin.role !== 'admin') return res.status(403).json({message: 'Akses terlarang'})
    next();
}