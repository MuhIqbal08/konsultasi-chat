import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useState } from 'react';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const KonsultasiChat = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState([]);
  const { userId } = useParams();
  console.log('userId: ', userId);

  useEffect(() => {
    const getChat = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/chat/${userId}`);
        setMessage(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    if (userId) {
      getChat();
    }
  }, [userId]);

  return (
    <div className='bg-gray-100 font-sans'>
      <div className='flex h-screen'>
        <div className='flex-1 flex flex-col'>
          <div className='flex p-4 border-b gap-3 items-center'>
            <button onClick={() => navigate(-1)}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              alt="User"
              className='w-10 h-10 rounded-full'
            />
            <div className='flex-col'>
              <h2 className='font-semibold'>Dr. Ari Wirawan</h2>
              <p className='text-gray-500'>Last seen 5 minutes ago</p>
            </div>
          </div>
          <div className='flex-1 overflow-y-auto'>
            <div className='p-4'>
              {/* Render messages dynamically */}
              {message.length > 0 ? (
                message.map((msg, index) => (
                  <div key={index} className={`flex ${msg.from === 'user' ? 'justify-end' : 'items-start'} mb-4`}>
                    {msg.from === 'user' && (
                      <img
                        src="https://randomuser.me/api/portraits/women/1.jpg"
                        alt="User"
                        className='w-10 h-10 rounded-full ml-3'
                      />
                    )}
                    <div className={`${msg.from === 'user' ? 'bg-green-200' : 'bg-gray-200'} rounded-lg p-2`}>
                      <p>{msg.text}</p>
                      <p className='text-xs text-gray-500'>{msg.time}</p>
                    </div>
                    {msg.from === 'doctor' && (
                      <img
                        src="https://randomuser.me/api/portraits/men/1.jpg"
                        alt="Doctor"
                        className='w-10 h-10 rounded-full'
                      />
                    )}
                  </div>
                ))
              ) : (
                <p className='flex justify-center items-center text-3xl font-sans font-bold'>No messages found.</p>
              )}
            </div>
          </div>
          <div className='flex-none p-4 border-t'>
            <input
              type="text"
              placeholder="Type a message"
              className='w-full px-3 py-2 rounded-md border bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KonsultasiChat;
