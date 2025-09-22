import Message from "../models/MessageModel.js"

export const addMessage = async(req, res) => {
    try {
        const { chatId, senderId, text } = req.body
        const message = await Message.create({
            chatId, senderId, text
        })
        res.status(201).json(message)
    } catch (error) {
        res.status(500).json(error.message)
    }
}

export const getMessage = async(req, res) => {
    const {chatId} = req.params;
    try {
        const result = await Message.findAll({where: {chatId}})
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json(error.message)
    }
}