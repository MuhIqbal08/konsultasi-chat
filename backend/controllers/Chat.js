import { Op } from "sequelize";
import Chat from "../models/ChatModel.js";

export const createChat = async(req, res) => {
  try {
    const newChat = await Chat.create({
      member: [req.body.senderId, req.body.receiverId],
    });

    res.status(201).json(newChat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const dokterChats = async (req, res) => {
  try {
    const dokterId = req.params.dokterId;
    const chats = await Chat.findAll({
      where: {
        member: {
          [Op.substring]: dokterId,
        },
      },
    });
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const userChats = async (req, res) => {
  try {
    const dokterId = req.params.dokterId;
    const userId = req.params.userId;

    const chats = await Chat.findAll({
      where: {
        member: {
          [Op.and]: [
            { [Op.substring]: dokterId },
            { [Op.substring]: userId },
          ],
        },
      },
    });

    const filteredChats = chats.filter(chat => {
      const members = JSON.parse(chat.member);
      return members.includes(dokterId) && members.includes(userId);
    });

    res.status(200).json(filteredChats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const findChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      where: {
        member: {
          [Op.substring] : `${req.params.firstId, req.params.secondId}`
        }
      }
    });
    res.status(200).json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
