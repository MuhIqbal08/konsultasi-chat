import express from 'express'
import dotenv from 'dotenv'
import { createChat, dokterChats, findChat, userChats } from '../controllers/Chat.js';
dotenv.config()

const chatRoute = express.Router()

chatRoute.post('/chat', createChat);
chatRoute.get('/chat/dokter/:dokterId', dokterChats);
chatRoute.get('/chat/:dokterId/:userId', userChats);
chatRoute.get('/chat/find/:firstId/:secondId', findChat);

export default chatRoute