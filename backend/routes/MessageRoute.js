import express from 'express'
import dotenv from 'dotenv'
import { addMessage, getMessage } from '../controllers/Message.js';
dotenv.config()

const messageRoute = express.Router()

messageRoute.post('/message', addMessage);
messageRoute.get('/message/:chatId', getMessage);
// make route for chatId

export default messageRoute