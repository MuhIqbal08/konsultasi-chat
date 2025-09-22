import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
const defaultProfile = require('../../assets/defaultProfile.png');

const FormEditProfileAdmin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [profilePicture, setProfilePicture] = useState(defaultProfile);
  const [savePicture, setSavePicture] = useState(null);
  const [message, setMessage] = useState('');
  // const { id } = useParams();
  const {user} = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    const getUserById = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/admin/${user?.uuid}`);
        const userData = response.data;
        setUsername(userData.username);
        if (userData.profilePicture) {
          setProfilePicture(userData.profilePicture);
        }
      } catch (error) {
        setMessage(error.message);
      }
    };
    getUserById();
  }, [user]);

  const updateUser = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    formData.append('confirmPassword', confirmPassword);
    if (savePicture) {
      formData.append('profilePicture', savePicture);
    }

    try {
      await axios.patch(`http://localhost:3500/admin/${user.uuid}`, formData);
      Swal.fire({
        icon: 'success',
        title: 'User updated successfully!',
        showConfirmButton: false,
        timer: 1500
      })
      navigate('/dashboard');
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message);
      }
    }
  };

  const handleUploadChange = (e) => {
    const file = e.target.files[0];
    setProfilePicture(URL.createObjectURL(file))
    setSavePicture(file)
  };

  return (
    <div className=''>
      <div className="p-4 flex justify-center items-center">
        <div className="p-4 border border-gray-200 border-dashed m-4  bg-gray-50 w-full rounded-lg dark:border-gray-700 min-h-fit">
          <form onSubmit={updateUser} encType='multipart/form-data'>
            {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p> }
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
              <div className='flex justify-between'>
                <h2 className="text-base font-bold leading-7 text-gray-900">Edit User</h2>
              </div>
                <div className='flex flex-col justify-center items-center gap-4'>
                  <img src={profilePicture} alt="" className='w-20 h-20 rounded-full'/>
                  <input type="file" onChange={handleUploadChange} className="block w-fit rounded-lg bg-gray-200 text-sm text-gray-500 file:me-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-green-700 hover:file:transition-all file:disabled:opacity-50 file:disabled:pointer-events-none dark:text-neutral-500 dark:file:bg-blue-500 dark:hover:file:bg-blue-400" />
                </div>
                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                  <div className="sm:col-span-3">
                    <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                      Username
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        id="username"
                        autoComplete="family-name"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                      Password
                    </label>
                    <div className="mt-2">
                      <input
                        id="password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='**********'
                        autoComplete="password"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="ConfirmPassword" className="block text-sm font-medium leading-6 text-gray-900">
                      Confirm Password
                    </label>
                    <div className="mt-2">
                      <input
                        id="ConfirmPassword"
                        name="ConfirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        autoComplete="ConfirmPassword"
                        placeholder='**********'
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-end gap-x-6">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="rounded-md bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormEditProfileAdmin;
