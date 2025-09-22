import express from 'express';
import cors from 'cors';
import session from 'express-session';
import dotenv from 'dotenv';
import db from './config/Database.js';
// import bodyParser from 'body-parser'
import SequelizeStore from 'connect-session-sequelize';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

dotenv.config();

// Dapatkan `__dirname`
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import userRoute from './routes/PasienRoute.js';
// import spesialistRoute from './routes/SpesialistRoute.js';
import authRoute from './routes/AuthRoute.js';
import spesialistRoute from './routes/SpesialistRoute.js';
import dokterRoute from './routes/DokterRoute.js';
import messageRoute from './routes/MessageRoute.js';
import adminRoute from './routes/AdminRoute.js';
import chatRoute from './routes/ChatsRoute.js';
import pasienRoute from './routes/PasienRoute.js';
import midtransRoute from './routes/MidtransRoute.js';

const app = express();

const sessionStore = SequelizeStore(session.Store);

const store = new sessionStore({
  db: db,
});

// (async () => {
//   await Dokter.sync();
// })();

app.use(
  session({
    secret: process.env.SESS_SECRET,
    resave: false,
    saveUninitialized: true,
    store: store,
    cookie: {
      secure: 'auto',
    },
  })
);

// store.sync();

app.use(
  cors({
    credentials: true,
    origin: 'http://localhost:3000',
  })
);

// app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.static('public'))
app.use('/images', express.static('images'))
app.use(express.static(path.join(__dirname, 'pictures')));




app.use(pasienRoute);
app.use(adminRoute);
app.use(dokterRoute);
app.use(spesialistRoute);
app.use(authRoute);
app.use(chatRoute);
app.use(messageRoute);
app.use(midtransRoute);

app.listen(3500, () => {
  console.log('Server up and running...');
});
