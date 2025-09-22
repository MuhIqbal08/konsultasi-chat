import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
const defaultProfile = require('../../assets/defaultProfile.png');

const FormEditUser = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState('');
  const [alamat, setAlamat] = useState('');
  const [noTelp, setNoTelp] = useState('');
  const [profilePicture, setProfilePicture] = useState(defaultProfile);
  const [savePicture, setSavePicture] = useState(null);
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const showPasswordHandler = () => {
    setShowPassword((prevState) => !prevState);
  };

  const showConfirmPasswordHandler = () => {
    setShowConfirmPassword((prevState) => !prevState);
  };

  useEffect(() => {
    const getUserById = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/users/${id}`);
        const userData = response.data;
        setName(userData.name);
        setUsername(userData.username);
        setJenisKelamin(userData.jenis_kelamin);
        setAlamat(userData.alamat);
        setNoTelp(userData.no_telp);
        if (userData.profilePicture) {
          setProfilePicture(userData.profilePicture);
        }
      } catch (error) {
        setMessage(error.message);
      }
    };
    getUserById();
  }, [id]);

  const handleUploadChange = (e) => {
    const file = e.target.files[0];
    console.log('editImageFile: ', URL.createObjectURL(file))
    console.log('editImage: ', (file))
    setProfilePicture(URL.createObjectURL(file))
    setSavePicture(file)
  };

  const updateUser = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('username', username);
    formData.append('password', password);
    formData.append('confirmPassword', confirmPassword);
    formData.append('jenis_kelamin', jenisKelamin);
    formData.append('alamat', alamat);
    formData.append('no_telp', noTelp);
    if (savePicture) {
      formData.append('profilePicture', savePicture);
    }

    try {
      await axios.patch(`http://localhost:3500/users/${id}`, formData);
      Swal.fire({
        icon: "success",
        title: "Pasien berhasil diedit",
        showConfirmButton: false,
        timer: 1500
      });
      navigate('/pasien');
    } catch (error) {
      if (error) {
        setMessage(error.message);
      }
    }
  };

  return (
    <div>
      <div className="p-4 sm:ml-64">
        <div className="p-4 border border-gray-200 border-dashed rounded-lg dark:border-gray-700 mt-14 min-h-fit">
          <form onSubmit={updateUser} encType='multipart/form-data'>
            {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p> }
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base font-bold leading-7 text-gray-900">Edit User</h2>
                <div className='flex flex-col justify-center items-center gap-4'>
                  <img src={profilePicture} alt="" className='w-20 h-20 rounded-full'/>
                  <input type="file" onChange={handleUploadChange} className="block w-fit rounded-lg bg-gray-200 text-sm text-gray-500 file:me-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-green-700 hover:file:transition-all file:disabled:opacity-50 file:disabled:pointer-events-none dark:text-neutral-500 dark:file:bg-blue-500 dark:hover:file:bg-blue-400" />
                </div>
                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                  <div className="sm:col-span-3">
                    <label htmlFor="nama-lengkap" className="block text-sm font-medium leading-6 text-gray-900">
                      Nama Lengkap
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="first-name"
                        value={name}
                        id="first-name"
                        autoComplete="given-name"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>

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
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="password"
                        placeholder='********'
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                      {showPassword ? <FaEyeSlash onClick={showPasswordHandler} className='relative left-26rem bottom-6.5'/> : <FaEye onClick={showPasswordHandler} className='relative left-26rem bottom-6.5'/>}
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
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        autoComplete="ConfirmPassword"
                        placeholder='********'
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                      {showConfirmPassword ? <FaEyeSlash onClick={showConfirmPasswordHandler} className='relative left-26rem bottom-6.5'/> : <FaEye onClick={showConfirmPasswordHandler} className='relative left-26rem bottom-6.5'/>}
                      {/* <FaEye className='relative left-26rem bottom-6.5'/> */}
                    </div>
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="jenisKelamin" className="block text-sm font-medium leading-6 text-gray-900">
                      Jenis Kelamin
                    </label>
                    <div className="mt-2">
                      <select
                        id="jenisKelamin"
                        name="jenisKelamin"
                        autoComplete="jenisKelamin-name"
                        value={jenisKelamin}
                        onChange={(e) => setJenisKelamin(e.target.value)}
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 pl-2"
                      >
                        <option>Laki - laki</option>
                        <option>Perempuan</option>
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <label htmlFor="noTelp" className="block text-sm font-medium leading-6 text-gray-900">
                      Nomor Telepon
                    </label>
                    <div className="mt-2">
                      <input
                        id="noTelp"
                        name="noTelp"
                        value={noTelp}
                        onChange={(e) => setNoTelp(e.target.value)}
                        autoComplete="noTelp"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="col-span-full">
                    <label htmlFor="alamat" className="block text-sm font-medium leading-6 text-gray-900">
                      Alamat
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="alamat"
                        id="alamat"
                        value={alamat}
                        onChange={(e) => setAlamat(e.target.value)}
                        autoComplete="alamat"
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

      {/* <div id="popup-modal" tabIndex="-1" className="hidden overflow-y-auto overflow-x-hidden  fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
        <div className="relative p-4 w-full max-w-md max-h-full justify-center">
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            <button
              type="button"
              className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
              onClick={hideModal}
            >
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
            <div className="p-5 text-center ">
              <svg className="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">Are you sure you want to delete this user?</h3>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
              >
                Yes, I'm sure
              </button>
              <button
                type="button"
                onClick={hideModal}
                className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
              >
                No, cancel
              </button>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default FormEditUser;
