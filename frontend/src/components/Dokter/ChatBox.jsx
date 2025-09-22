import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { format } from "timeago.js";
import { LogOut, reset } from "../../features/authSlice";

const ChatBox = ({ chat, currentUserId, setSendMessages, receiveMessages, online }) => {
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessages, setNewMessages] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const scroll = useRef();

  const logout = () => {
    dispatch(LogOut());
    dispatch(reset());
    navigate("/");
  };

  const handleChange = (e) => {
    setNewMessages(e.target.value);
  };

  useEffect(() => {
    const userId = chat?.member?.find((id) => id !== currentUserId);
    const getUsersById = async () => {
      const response = await axios.get(`http://localhost:3500/users/${userId}`);
      setUsers(response.data);
    };
    if (chat !== null) {
      getUsersById();
    }
  }, [chat, currentUserId]);

  useEffect(() => {
    const getMessagesById = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/message/${chat?.uuid}`);
        setMessages(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    if (chat !== null) {
      getMessagesById();
    }
  }, [chat]);

  useEffect(() => {
    if (receiveMessages !== null && receiveMessages?.chatId === chat?.uuid) {
      setMessages((prev) => [...prev, receiveMessages]);
    }
  }, [receiveMessages, chat]);

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const message = {
      senderId: currentUserId,
      text: newMessages,
      chatId: chat.uuid,
    };

    const receiverId = chat?.member?.find((id) => id !== currentUserId);
    setSendMessages({ ...message, receiverId });

    try {
      const { data } = await axios.post("http://localhost:3500/message", message);
      setMessages((prevMessages) => [...prevMessages, data]);
      setNewMessages("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="flex-1 flex flex-col w-full h-screen">
        <div className="flex p-2 items-center border-b w-full justify-between">
          <div className="flex flex-col">
            <h2 className="font-semibold">{users?.name}</h2>
            {online ? <p className="text-sm text-green-500">Online</p> : <p className="text-sm text-gray-500">Offline</p>}
          </div>
          <div className="flex right-0">
            <Link
              to={"/"}
              onClick={logout}
              className="py-1 px-6 bg-red-500 rounded-lg text-white border hover:bg-white hover:border-red-500 hover:text-red-500 transition-all"
            >
              Logout
            </Link>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            {messages.map((message, i) => (
              <div key={i} ref={scroll}>
                {message.senderId === currentUserId ? (
                  <div className="flex justify-end mb-4">
                    <div className="bg-green-200 rounded-lg p-2">
                      <p>{message?.text}</p>
                      <p className="text-xs text-gray-500">
                        {format(message?.createdAt)}
                      </p>
                    </div>
                    <img
                      src="https://randomuser.me/api/portraits/women/1.jpg"
                      alt="User"
                      className="ml-2 h-8 w-8 rounded-full"
                    />
                  </div>
                ) : (
                  <div className="flex justify-start mb-4">
                    <img
                      src="https://randomuser.me/api/portraits/men/1.jpg"
                      alt="User"
                      className="mr-2 h-8 w-8 rounded-full"
                    />
                    <div className="bg-gray-200 rounded-lg p-2">
                      <p>{message?.text}</p>
                      <p className="text-xs text-gray-500">
                        {format(message?.createdAt)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex p-4 border-t">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
            onChange={handleChange}
            value={newMessages}
          />
          <button
            className="ml-2 px-4 py-2 bg-green-500 text-white border rounded-md hover:border-green-500 hover:text-primary hover:bg-white transition-all"
            onClick={handleSend}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
