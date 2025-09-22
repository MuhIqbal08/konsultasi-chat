import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
const defaultProfile = require('../../assets/defaultProfile.png')

const Conversation = ({data, currentUserId, online}) => {
    const [users, setUsers] = useState([])
    const dispatch = useDispatch()

    console.log('onlineConversation: ', online)

    useEffect(() => {
        const userId = data.member.find((id) => id !== currentUserId)
        console.log('userId: ', userId)
        const getUsersById = async () => {
            const response = await axios.get(`http://localhost:3500/users/${userId}`)
            setUsers(response.data)
            dispatch({type: "SAVE_USER", data: response.data})
        }
        if(userId) {
            getUsersById()
        }
    }, [currentUserId])
  return (
    <div>
        <div class="flex flex-col space-y-2">
                {/* <!-- Chat Item --> */}
                <div class="flex items-center p-4 bg-white border-b hover:bg-green-100 transition-all cursor-pointer">
                    <img src={users.profilePicture === null || users.profilePicture === '' ? defaultProfile : users.profilePicture} alt="User" class="w-12 h-12 rounded-full" />
                    <div class="ml-4">
                                <h4 class="font-semibold">{users?.name}</h4>
                                {/* <p className='text-green-500'>{online ? 'Online' : 'Offline'}</p> */}
                                {online ? <p className='text-sm text-green-500'>Online</p> : <p className='text-sm text-gray-500'>Offline</p>}
                    </div>
                </div>
                {/* <!-- More chat items... --> */}
            </div>
    </div>
  )
}

export default Conversation