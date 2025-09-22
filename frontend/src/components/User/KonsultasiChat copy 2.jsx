import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useState } from 'react';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Conversation from '../Dokter/Conversation';
import { useSelector } from 'react-redux';
import ChatBox from '../Dokter/ChatBox';

const KonsultasiChat = () => {
  const navigate = useNavigate();
  const [chats, setChats] = useState([]);
  const {userId} = useParams()
  console.log('userId: ', userId)
  // const [currentChats, setCurrentChats] = useState([]);
  // const { user } = useSelector((state) => state.auth);
  // console.log('user: ', user)
  // const userId = user.uuid
  // console.log('currentChat: ', currentChats)

  useEffect(() => {
    const getChat = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/chat/${userId}`);
        console.log(response.data);
        const chatData = response.data.map(chat => ({
          ...chat,
          member: JSON.parse(chat.member)
        }))

        setChats(chatData)
        console.log('chatData: ', chatData)
      } catch (error) {
        console.log(error.message);
      }
    };
    if (userId) {
      getChat();
    }
  }, [userId]);

  return (
    <div class="flex h-screen">
        <div class="flex-none w-1/4 border-r overflow-y-auto hide-on-mobile">
            <div class="p-4">
                <input type="text" placeholder="Search" class="w-full px-3 py-2 rounded-md border bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
            </div>
            {chats.map((chat) => (
               // <div onClick={setCurrentChats(chat)}>
                <Conversation data={chat} currentUserId={userId} />
              // </div>
            ))}
        </div>
        <div class="flex-1 flex flex-col">
            <div class="flex p-4 border-b">
              <div className='flex flex-col'>
                <h2 class="font-semibold">Jane Doe</h2>
                <p class="text-gray-500">Last seen 5 minutes ago</p>
              </div>
              <div className='flex '>
              <Link to={'/'} className='py-2 px-4 bg-blue-500 rounded-lg text-white border hover:bg-white hover:border-blue-500 hover:text-blue-500 transition-all'>Back</Link>
              </div>
            </div>
            <div class="flex-1 overflow-y-auto">
                <div class="p-4">
                    {/* <ChatBox chat={currentChats} currentUserId={userId} /> */}
                </div>
            </div>
            <div class="flex-none p-4 border-t">
                <input type="text" placeholder="Type a chat" class="w-full px-3 py-2 rounded-md border bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
            </div>
        </div>
    </div>
  );
}

export default KonsultasiChat;
