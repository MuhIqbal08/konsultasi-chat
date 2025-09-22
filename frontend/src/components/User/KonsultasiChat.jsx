import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef, useState } from "react";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { format } from "timeago.js";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";
const defaultProfile = require("../../assets/defaultProfile.png");

const KonsultasiChat = () => {
  const navigate = useNavigate();
  const [chats, setChats] = useState([]);
  const [users, setUsers] = useState([]);
  const [dokter, setDokter] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessages, setNewMessages] = useState("");
  const [sendMessages, setSendMessages] = useState(null);
  const [recieveMessages, setRecieveMessages] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socket = useRef();
  const { user } = useSelector((state) => state.auth);
  const [currentChat, setCurrentChat] = useState(null);
  const scroll = useRef();
  const { dokterId } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/users/${user.uuid}`);
        setUsers(response.data);
      } catch (error) {
        console.log(error.message);
      }
    } 
    if(user) {
      getUsers()
    }
  }, [user])

  // Fetch chat data when component mounts or dokterId changes
  useEffect(() => {
    const getChat = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3500/chat/${dokterId}/${user?.uuid}`
        );
        const chatData = response.data.map((chat) => ({
          ...chat,
          member: JSON.parse(chat.member),
        }));
        setChats(chatData);
        if (chatData.length > 0) {
          setCurrentChat(chatData[0]);
        }
      } catch (error) {
        console.log(error.message);
      }
    };
    if (user) {
      getChat();
    }
  }, [dokterId, user]);

  // Fetch user data by doctorId
  useEffect(() => {
    const getUsersById = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/dokter/${dokterId}`);
        setDokter(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    if (dokterId) {
      getUsersById();
    }
  }, [dokterId]);

  // Fetch messages when currentChat changes
  useEffect(() => {
    const getMessages = async () => {
      if (currentChat) {
        try {
          const response = await axios.get(
            `http://localhost:3500/message/${currentChat.uuid}`
          );
          setMessages(response.data);
        } catch (error) {
          console.log(error.message);
        }
      }
    };
    getMessages();
  }, [currentChat]);

  // Handle sending a new message
  const handleSend = async (e) => {
    e.preventDefault();
    const message = {
      senderId: user?.uuid,
      text: newMessages,
      chatId: currentChat?.uuid,
    };

    const receiverId = currentChat?.member?.find((id) => id !== user?.uuid);
    setSendMessages({ ...message, receiverId });

    try {
      const { data } = await axios.post(
        "http://localhost:3500/message",
        message
      );
      setMessages((prevMessages) => [...prevMessages, data]);
      setNewMessages("");
    } catch (error) {
      console.log(error);
    }
  };

  // Set up socket connection
  useEffect(() => {
    socket.current = io("ws://localhost:8800");
    socket.current.emit("new-user-add", user?.uuid);
    socket.current.on("get-users", (users) => {
      setOnlineUsers(users);
    });

    socket.current.on("recieve-message", (data) => {
      setRecieveMessages(data);
    });

    return () => {
      socket.current.disconnect();
    };
  }, [user]);

  // Update messages when new message is received
  useEffect(() => {
    if (sendMessages !== null) {
      socket.current?.emit("send-message", sendMessages);
    }
  }, [sendMessages]);

  useEffect(() => {
    if (recieveMessages !== null && recieveMessages?.chatId === currentChat?.uuid) {
      setMessages((prev) => [...prev, recieveMessages]);
    }
  }, [recieveMessages, currentChat]);

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const checkOnlineStatus = (chat) => {
    const chatMember = chat?.member?.find((member) => member !== user?.uuid);
    const online = onlineUsers.find((user) => user?.userId === chatMember);
    return online ? true : false;
  };

  return (
    <div className="bg-gray-100 font-sans">
      <div className="flex h-screen">
        <div className="flex-1 flex flex-col">
          <div className="flex p-4 border-b gap-3 items-center">
            <button onClick={() => navigate(-1)}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <img
              src={dokter.profilePicture === null || dokter.profilePicture === '' ? defaultProfile : dokter.profilePicture}
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-col">
              <h2 className="font-semibold">{dokter?.name}</h2>
              {checkOnlineStatus(currentChat) ? (
                <p className="text-green-500">Online</p>
              ) : (
                <p className="text-gray-500">Offline</p>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              {messages.length > 0 ? (
                messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.senderId === user?.uuid ? "justify-end" : "items-start"
                    } mb-4`}
                  >
                    <div
                      className={`${
                        msg.senderId === user?.uuid
                          ? "bg-green-200"
                          : "bg-gray-200"
                      } rounded-lg p-2 max-w-[50%]`}
                    >
                      <p className="">{msg.text}</p>
                      <p className="text-xs text-gray-500">
                        {format(msg.createdAt)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="flex justify-center items-center text-3xl font-sans font-bold">
                  No messages found.
                </p>
              )}
            </div>
            <div ref={scroll} />
          </div>
          <div className="flex gap-2 p-2 border-t">
            <input
              type="text"
              placeholder="Type a message"
              onChange={(e) => setNewMessages(e.target.value)}
              value={newMessages}
              className="w-full px-3 py-2 rounded-md border bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <button
              onClick={handleSend}
              className="py-1 px-6 bg-primary rounded-lg text-white border hover:bg-white hover:bg-border-primary hover:text-primary transition-all"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KonsultasiChat;
