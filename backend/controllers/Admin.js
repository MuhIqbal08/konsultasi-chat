import Admin from "../models/AdminModel.js";
import bcrypt from 'bcrypt'

export const getAdmin = async(req, res) => {
    try {
        const admin = await Admin.findAll({
            attributes: ['uuid', 'username', 'role','profilePicture']
        });
        res.status(200).json(admin);
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const getAdminById = async (req, res) => {
    try {
        const admin = await Admin.findOne({
            attributes: ['uuid', 'username', 'role', 'profilePicture'],
            where: {
                uuid: req.params.id
            },
        });
        res.status(200).json(admin);
    } catch (error) {
        res.status(500).json({message: error.message})
    }
};

export const createAdmin = async (req, res) => {
    const { username, password, confirmPassword, role, } = req.body;
  
    try {
      const existingAdmin = await Admin.findOne({ where: { username } });
      if (existingAdmin) return res.status(400).json({ message: 'Username sudah digunakan!' });
      if (password !== confirmPassword) return res.status(400).json({ message: 'Password dan Confirm password tidak cocok' });
      if (!password) return res.status(400).json({ message: 'Empty Password!' });
  
      const salt = await bcrypt.genSalt();
      const hashPassword = await bcrypt.hash(password, salt);
      
      let imageUrl = '';
      if (req.file) {
        imageUrl = req.protocol + "://localhost:3500" + "/pictures/" + req.file.filename;
      }
      console.log('imageUrl: ', imageUrl)
  
      await Admin.create({
        username,
        password: hashPassword,
        role,
        profilePicture: imageUrl
      });
  
      res.status(201).json({ message: "Register berhasil" });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
};

export const updateAdmin = async(req, res)  => {
    const admin = await Admin.findOne({
        where: {
            uuid: req.params.id
        }
    })
    if (!admin) return res.status(404).json({ message: 'User tidak ditemukan' });
    const {name, username, password, confirmPassword,} = req.body
    let hashPassword;
    if(password ==='' || password === null) {
        hashPassword = admin.password 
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
        await Admin.update({
            name: name,
            username: username,
            password: hashPassword,
            profilePicture: imageUrl
        }, {
            where: {
                id: admin.id
            }
        });
        res.status(200).json({ message: 'User updated!' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}