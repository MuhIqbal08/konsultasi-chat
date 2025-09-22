import { Sequelize, UUIDV4 } from 'sequelize';
import db from '../config/Database.js';
import Divisi from './SpesialistModel.js';
import Spesialist from './SpesialistModel.js';

const { DataTypes } = Sequelize;

const Chat = db.define(
  'chat',
  {
    uuid: {
      type: DataTypes.STRING,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    member: {
        type: DataTypes.JSON
    }
  },
  {
    freezeTableName: true,
    timestamps: true
  }
);


export default Chat;
