import express from 'express'
import dotenv from 'dotenv'
import { postMidtrans } from '../controllers/Midtrans.js';
dotenv.config()

const midtransRoute = express.Router()

midtransRoute.post('/midtrans', postMidtrans);

export default midtransRoute