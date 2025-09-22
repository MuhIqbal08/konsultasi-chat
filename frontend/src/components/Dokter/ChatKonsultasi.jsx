import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Conversation from "./Conversation";
import ChatBox from "./ChatBox";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import { LogOut, reset } from "../../features/authSlice";
import { format } from "timeago.js";
import { FaMagnifyingGlass } from "react-icons/fa6";
import Swal from "sweetalert2";
const defaultProfile = require("../../assets/defaultProfile.png");

const ChatKonsultasi = () => {
  const [chats, setChats] = useState([]);
  const [users, setUsers] = useState([]);
  const [dokter, setDokter] = useState([]);
  const [currentChats, setCurrentChats] = useState(null);
  const [filterUser, setFilterUser] = useState([]);
  const [sendMessages, setSendMessages] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessages, setNewMessages] = useState("");
  const [recieveMessages, setRecieveMessages] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [profilePicture, setProfilePicture] = useState(defaultProfile)
  const [searchTerm, setSearchTerm] = useState(""); // Added state for search input
  const socket = useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const scroll = useRef();
  console.log("user: ", user);

  useEffect(() => {
    const getDokter = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3500/dokter/${user?.uuid}`
        );
        setDokter(response.data);
        setProfilePicture(response.data.profilePicture)
      } catch (error) {
        console.log(error.message);
      }
    }
    if(user) {
      getDokter()
    }
  }, [user])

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
        console.log('chatData: ', chatData)
        setChats(chatData);
      } catch (error) {
        console.log(error.message);
      }
    };
    if (user) {
      getChat();
    }
  }, [user]);

  // useEffect(() => {
  //   const userId = chats.member?.find((id) => id !== user?.uuid);
  //   console.log('filterUserId: ',userId)
  //   const getUsersById = async () => {
  //     const response = await axios.get(`http://localhost:3500/users/${userId}`);
  //     console.log('filterUser: ', response.data)
  //     setFilterUser(response.data);
  //   };
  //   if (chats !== null) {
  //     getUsersById();
  //   }
  // }, [chats]);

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

  const logout = () => {
    Swal.fire({
      icon: "success",
      title: "Anda berhasil logout",
      showConfirmButton: false,
      timer: 1000
    });
    dispatch(LogOut());
    dispatch(reset());
    navigate("/");
  };

  const handleChange = (e) => {
    setNewMessages(e.target.value);
  };

  useEffect(() => {
    const userId = currentChats?.member?.find((id) => id !== user?.uuid);
    console.log('currentUserId: ', userId)
    const getUsersById = async () => {
      const response = await axios.get(`http://localhost:3500/users/${userId}`);
      setUsers(response.data);
    };
    if (currentChats !== null) {
      getUsersById();
    }
  }, [currentChats, user]);


  useEffect(() => {
    const getMessagesById = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3500/message/${currentChats?.uuid}`
        );
        setMessages(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    if (currentChats !== null) {
      getMessagesById();
    }
  }, [currentChats]);

  useEffect(() => {
    if (
      recieveMessages !== null &&
      recieveMessages?.chatId === currentChats?.uuid
    ) {
      setMessages((prev) => [...prev, recieveMessages]);
    }
  }, [recieveMessages, currentChats]);

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const message = {
      senderId: user?.uuid,
      text: newMessages,
      chatId: currentChats.uuid,
    };

    const receiverId = currentChats?.member?.find((id) => id !== user?.uuid);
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

  const checkOnlineStatus = (chat) => {
    const chatMember = chat.member.find((member) => member !== user.uuid);
    const online = onlineUsers.find((user) => user.userId === chatMember);
    return online ? true : false;
  };

  console.log('testUser: ', filterUser)

  // Filter conversations based on search term
  // const filteredChats = chats.filter((chat) => {
  //   const chatMember = chat.member.find((member) => member !== users?.uuid);
  //   const user = users.find((u) => u.uuid === chatMember);
  //   return user?.name.toLowerCase().includes(searchTerm.toLowerCase());
  // });

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

//   const filteredConversation = users.filter((user) => {
//     user.name.toLowerCase().includes(searchTerm.toLowerCase())
// })

  return (
    <div class="flex h-screen">
      <div class="flex-none w-1/4 border-r overflow-y-auto hide-on-mobile">
        <div class="p-4">
        <div className="relative mt-1">
              <div className="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                </svg>
              </div>
              <input
                type="text"
                id="table-search"
                className="block py-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-full bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Search for items"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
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
          <div>
            <div className="flex-1 flex flex-col w-full h-screen">
              <div className="flex p-2 items-center border-b w-full justify-between">
                <div className="flex flex-col">
                  <h2 className="font-semibold">{users?.name}</h2>
                  {checkOnlineStatus(currentChats) ? (
                    <p className="text-sm text-green-500">Online</p>
                  ) : (
                    <p className="text-sm text-gray-500">Offline</p>
                  )}
                </div>
                <div className="flex right-0 gap-4">
                  <Link to={`/edit/dokter/${user.uuid}`}>
                    <img src={profilePicture === null || profilePicture === '' ? defaultProfile : profilePicture} alt="" className="w-10 h-10 rounded-full cursor-pointer border border-primary"/>
                  </Link>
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
                      {message.senderId === user?.uuid ? (
                        <div className="flex justify-end mb-4">
                          <div className="bg-green-200 rounded-lg p-2 max-w-[50%]">
                            <p>{message?.text}</p>
                            <p className="text-xs text-gray-500">
                              {format(message?.createdAt)}
                            </p>
                          </div>
                          <img
                            src={dokter.profilePicture === null || dokter.profilePicture === '' ? defaultProfile : dokter.profilePicture}
                            alt="User"
                            className="ml-2 h-8 w-8 rounded-full"
                          />
                        </div>
                      ) : (
                        <div className="flex justify-start mb-4">
                          <img
                            src={users.profilePicture === null || users.profilePicture === '' ? defaultProfile : users.profilePicture}
                            alt="User"
                            className="mr-2 h-8 w-8 rounded-full"
                          />
                          <div className="bg-gray-200 rounded-lg p-2 max-w-[50%]">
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
        ) : (
          <div className="flex-1 flex flex-col w-full h-screen">
            <div className="flex p-2 items-center border-b w-full justify-between">
              <div className="flex flex-col">
              </div>
              <div className="flex right-0 gap-4">
              <img src={profilePicture === null || profilePicture === '' ? defaultProfile : profilePicture} alt="" className="w-10 h-10 rounded-full cursor-pointer border border-primary"/>
                <Link
                  to={"/"}
                  onClick={logout}
                  className="py-1 px-6 bg-red-500 rounded-lg text-white border hover:bg-white hover:border-red-500 hover:text-red-500 transition-all"
                >
                  Logout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatKonsultasi;
