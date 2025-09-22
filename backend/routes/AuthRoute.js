import express from 'express'
import dotenv from 'dotenv'
import { Login, LoginAdmin, LoginDokter, logOut, Me, MeAdmin, MeDokter } from '../controllers/Auth.js'
dotenv.config()

const authRoute = express.Router()

authRoute.get('/me', Me)
authRoute.get('/me/dokter', MeDokter)
authRoute.get('/me/admin', MeAdmin)
authRoute.post('/login', Login)
authRoute.post('/login/dokter', LoginDokter)
authRoute.post('/login/admin', LoginAdmin)
authRoute.delete('/logout', logOut)

export default authRoute;