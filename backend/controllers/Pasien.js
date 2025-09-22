import Pasien from "../models/PasienModel.js";
import bcrypt from 'bcrypt'

export const getPasien = async(req, res) => {
    try {
        const pasien = await Pasien.findAll({
            attributes: ['uuid', 'name', 'username', 'role', 'jenis_kelamin', 'alamat', 'no_telp', 'profilePicture']
        });
        res.status(200).json(pasien);
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const getPasienById = async (req, res) => {
    try {
        const pasien = await Pasien.findOne({
            attributes: ['uuid', 'name', 'username', 'role', 'jenis_kelamin', 'alamat', 'no_telp', 'profilePicture'],
            where: {
                uuid: req.params.id
            },
        });
        res.status(200).json(pasien);
    } catch (error) {
        res.status(500).json({message: error.message})
    }
};

export const createPasien = async (req, res) => {
    const { name, username, password, confirmPassword, role, jenis_kelamin, alamat, no_telp } = req.body;
  
    try {
      const existingPasien = await Pasien.findOne({ where: { username } });
      if (existingPasien) return res.status(400).json({ message: 'username sudah digunakan!' });
      if (password !== confirmPassword) return res.status(400).json({ message: 'Password dan Confirm password tidak cocok' });
      if (!password) return res.status(400).json({ message: 'Empty Password!' });
  
      const salt = await bcrypt.genSalt();
      const hashPassword = await bcrypt.hash(password, salt);
      
      let imageUrl = '';
      if (req.file) {
        imageUrl = req.protocol + "://localhost:3500" + "/pictures/" + req.file.filename;
      }
      console.log('imageUrl: ', imageUrl)
  
      await Pasien.create({
        name,
        username,
        password: hashPassword,
        role,
        jenis_kelamin,
        alamat,
        no_telp,
        profilePicture: imageUrl
      });
  
      res.status(201).json({ message: "Register berhasil" });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

export const updatePasien = async(req, res)  => {
    const pasien = await Pasien.findOne({
        where: {
            uuid: req.params.id
        }
    })
    if (!pasien) return res.status(404).json({ message: 'Pasien tidak ditemukan' });
    const {name, username, password, confirmPassword, jenis_kelamin, alamat, no_telp} = req.body
    let hashPassword;
    if(password ==='' || password === null) {
        hashPassword = pasien.password 
    } else {
        const salt = await bcrypt.genSalt()
        hashPassword = await bcrypt.hash(password, salt)
    }
    if(password !== confirmPassword) return res.status(400).json({message: 'Password dan Confirm password tidak cocok'})
        let imageUrl = ''
        if(req.file) {
            imageUrl = req.protocol + "://localhost:3500" + "/pictures/" + req.file.filename;
        }
    try {
        await Pasien.update({
            name,
            username,
            password: hashPassword,
            jenis_kelamin,
            alamat,
            no_telp,
            profilePicture: imageUrl
        }, {
            where: {
                id: pasien.id
            }
        });
        res.status(200).json({ message: 'Pasien updated!' });
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}

export const deletePasien = async(req, res) => {
    const pasien = await Pasien.findOne({
        where: {
            uuid: req.params.id
        }
    })
    if (!pasien) return res.status(404).json({ message: 'Pasien tidak ditemukan' });
    try {
        await Pasien.destroy({
            where: {
                id: pasien.id
            }
        })
        res.status(200).json({message: "Pasien Deleted"});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
