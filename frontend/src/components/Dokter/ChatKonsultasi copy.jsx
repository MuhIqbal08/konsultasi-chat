import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Conversation from "./Conversation";
import ChatBox from "./ChatBox";
import { io } from "socket.io-client";
import { useSelector } from "react-redux";

const ChatKonsultasi = () => {
  const [chats, setChats] = useState([]);
  const [currentChats, setCurrentChats] = useState(null);
  const [sendMessages, setSendMessages] = useState(null);
  const [recieveMessages, setRecieveMessages] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socket = useRef();
  console.log('user: ', user)

  useEffect(() => {
    const getChat = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3500/chat/dokter/${user?.uuid}`
        );
        const chatData = response.data.map((chat) => ({
          ...chat,
          member: JSON.parse(chat.member),
        }));

        setChats(chatData);
      } catch (error) {
        console.log(error.message);
      }
    };
    if (user) {
      getChat();
    }
  }, [user]);

  // connect socket.io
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

  const checkOnlineStatus = (chat) => {
    const chatMember = chat.member.find((member) => member !== user?.uuid);
    const online = onlineUsers.find((user) => user.userId === chatMember);
    return online ? true : false;
  };

  return (
    <div class="flex h-screen">
      <div class="flex-none w-1/4 border-r overflow-y-auto hide-on-mobile">
        <div class="p-4">
          <input
            type="text"
            placeholder="Search"
            class="w-full px-3 py-2 rounded-md border bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>
        {chats.map((chat) => (
          <div
            key={chat.id}
            online={checkOnlineStatus(chat)}
            onClick={() => {
              setCurrentChats(chat);
            }}
          >
            <Conversation
              data={chat}
              currentUserId={user?.uuid}
              online={checkOnlineStatus(chat)}
            />
          </div>
        ))}
      </div>
      <div className="w-full h-screen">
        {currentChats ? (
          <ChatBox
            chat={currentChats}
            currentUserId={user?.uuid}
            setSendMessages={setSendMessages}
            recieveMessages={recieveMessages}
          />
        ) : (
          <div className="w-full h-screen"></div>
        )}
      </div>
    </div>
  );
};

export default ChatKonsultasi;
