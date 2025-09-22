import Admin from "../models/AdminModel.js";
import Dokter from "../models/DokterModel.js";
import Pasien from "../models/PasienModel.js";
import bcrypt from "bcrypt";

export const Login = async (req, res) => {
  const user = await Pasien.findOne({
    where: {
      username: req.body.username,
    },
  });
  console.log('user: ', user)
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(400).json({ message: 'Wrong Password' });
  req.session.userId = user.uuid;
  const uuid = user.uuid;
  const name = user.name;
  const username = user.username;
  const role = user.role;
  const jenis_kelamin = user.jenis_kelamin;
  const alamat = user.alamat;
  const no_telp = user.no_telp;
  const profilePicture = user.profilePicture;
  res.status(200).json({ uuid, name, username, role, jenis_kelamin, alamat, no_telp, profilePicture });
};

export const LoginAdmin = async (req, res) => {
  const user = await Admin.findOne({
    where: {
      username: req.body.username,
    },
  });
  console.log('user: ', user)
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(400).json({ message: 'Wrong Password' });
  req.session.adminId = user.uuid;
  const uuid = user.uuid;
  const username = user.username;
  const role = user.role;
  const profilePicture = user.profilePicture;
  res.status(200).json({ uuid, username, role, profilePicture });
};

export const LoginDokter = async (req, res) => {
  const dokter = await Dokter.findOne({
    where: {
      username: req.body.username,
    },
  });
  console.log('dokter: ', dokter)
  if (!dokter) return res.status(404).json({ message: 'Dokter tidak ditemukan' });
  const match = await bcrypt.compare(req.body.password, dokter.password);
  if (!match) return res.status(400).json({ message: 'Wrong Password' });
  req.session.dokterId = dokter.uuid;
  const uuid = dokter.uuid;
  const name = dokter.name;
  const username = dokter.username;
  const role = dokter.role;
  const spesialistId = dokter.spesialistId;
  const jenis_kelamin = dokter.jenis_kelamin;
  const pengalaman = dokter.pengalaman;
  const visi = dokter.visi;
  res.status(200).json({ uuid, name, username, role, jenis_kelamin, spesialistId, pengalaman, visi });
};

export const Me = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Mohon login ke akun Anda!' });
  }
  console.log('userId: ', req.session.userId)
  const user = await Pasien.findOne({
    attributes: ['uuid', 'name', 'username', 'role', 'jenis_kelamin', 'alamat', 'no_telp', 'profilePicture'],
    where: {
      uuid: req.session.userId,
    },
  });
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.status(200).json(user);
};

export const MeDokter = async (req, res) => {
  if (!req.session.dokterId) {
    console.log('dokterId: ', req.session.dokterId)
    return res.status(401).json({ message: 'Mohon login ke akun Anda!' });
  }
  console.log('dokterId: ', req.session.dokterId)
  const dokter = await Dokter.findOne({
    attributes: ['uuid', 'name', 'username', 'role', 'spesialistId', 'jenis_kelamin', 'pengalaman', 'visi'],
      where: {
        uuid: req.session.dokterId,
      },
  });
  if (!dokter) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.status(200).json(dokter);
};

export const MeAdmin = async (req, res) => {
  if (!req.session.adminId) {
    console.log('adminId: ', req.session.adminId)
    return res.status(401).json({ message: 'Mohon login ke akun Anda!' });
  }
  console.log('adminId: ', req.session.adminId)
  const admin = await Admin.findOne({
    attributes: ['uuid','username', 'role'],
      where: {
        uuid: req.session.adminId,
      },
  });
  if (!admin) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.status(200).json(admin);
};

export const logOut = (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(400).json({ message: 'Tidak dapat logout' });
    res.status(200).json({ message: 'Anda telah logout' });
  });
};
