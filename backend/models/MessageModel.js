import { Sequelize } from 'sequelize';
import db from '../config/Database.js';


const { DataTypes } = Sequelize;

const Message = db.define(
  'message',
  {
    chatId: {
        type: DataTypes.STRING
    },
    senderId: {
        type: DataTypes.STRING
    },
    text: {
        type: DataTypes.STRING
    }
  },
  {
    freezeTableName: true,
    timestamps:true
  }
);


export default Message;
