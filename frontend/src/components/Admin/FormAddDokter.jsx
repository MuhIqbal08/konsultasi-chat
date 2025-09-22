import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
const defaultProfile = require('../../assets/defaultProfile.png');

const FormAddUser = () => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Dokter');
  const [jenisKelamin, setJenisKelamin] = useState('Laki - laki');
  const [spesialistList, setSpesialistList] = useState([]);
  const [selectedSpesialist, setSelectedSpesialist] = useState('');
  const [pengalaman, setPengalaman] = useState('');
  const [visi, setVisi] = useState('');
  const [message, setMessage] = useState('');
  const [harga, setHarga] = useState();
  const [profilePicture, setProfilePicture] = useState(defaultProfile);
  const [savePicture, setSavePicture] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // const [defaultProfile, setDefaultProfile] = useState()
  const navigate = useNavigate();

  useEffect(() => {
    const getSpesialist = async() => {
      try {
        const response = await axios.get('http://localhost:3500/spesialist');
        console.log('Spesialist List: ', response.data);
        setSpesialistList(response.data);
      } catch (error) {
        console.error('Error fetching spesialist list', error);
      }
    }
    getSpesialist();
  }, []);

  const handleUploadChange = (e) => {
    const file = e.target.files[0]
    setProfilePicture(URL.createObjectURL(file))
    setSavePicture(file)
  };

  const addDokter = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('username', username);
    formData.append('password', password);
    formData.append('confirmPassword', confirmPassword);
    formData.append('role', role);
    formData.append('spesialistId', selectedSpesialist);
    formData.append('jenis_kelamin', jenisKelamin);
    formData.append('pengalaman', pengalaman);
    formData.append('visi', visi);
    formData.append('harga', harga);
    if (savePicture) {
      formData.append('profilePicture', savePicture);
    }

    try {
      await axios.post('http://localhost:3500/dokter', formData);
      Swal.fire({
        icon: 'success',
        title: 'Berhasil menambahan dokter!',
        showConfirmButton: false,
        timer: 1000
      })
      navigate('/dokter');
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message);
      }
    }
  };

  return (
    <div>
      <div className="p-4 sm:ml-64">
        <div className="p-4 border border-gray-200 border-dashed rounded-lg dark:border-gray-700 mt-14 min-h-fit">
          <form onSubmit={addDokter} encType='multipart/form-data'>
            {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p>}
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base font-bold leading-7 text-gray-900">Tambah Dokter</h2>
                <div className='flex flex-col justify-center items-center gap-4'>
                  <img src={profilePicture} className="w-20 h-20 rounded-full" alt="" />
                  <input
                    type="file"
                    onChange={handleUploadChange}
                    className="block w-fit rounded-lg bg-gray-200 text-sm text-gray-500 file:me-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-green-700 hover:file:transition-all file:disabled:opacity-50 file:disabled:pointer-events-none dark:text-neutral-500 dark:file:bg-blue-500 dark:hover:file:bg-blue-400"
                  />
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
                        placeholder='************'
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    {showPassword ? (
                      <FaEyeSlash
                        className="relative left-26rem bottom-6.5 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    ) : (
                      <FaEye
                        className="relative left-26rem bottom-6.5 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    )}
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
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                      {showConfirmPassword ? (
                        <FaEyeSlash
                          className="relative left-26rem bottom-6.5 cursor-pointer"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        />
                      ) : (
                        <FaEye
                          className="relative left-26rem bottom-6.5 cursor-pointer"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        />
                      )}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="spesialist" className="block text-sm font-medium leading-6 text-gray-900">
                      Spesialist
                    </label>
                    <div className="mt-2">
                      <select
                        id="spesialist"
                        name="spesialist"
                        autoComplete="spesialist-name"
                        value={selectedSpesialist}
                        onChange={(e) => setSelectedSpesialist(e.target.value)} // Update this line
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 pl-2"
                      >
                        {spesialistList.map((spesialis) => (
                            <option key={spesialis.id} value={spesialis.id}>{spesialis.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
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
                        <option value="Laki - laki">Laki - laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="visi" className="block text-sm font-medium leading-6 text-gray-900">
                      Pengalaman
                    </label>
                    <div className="mt-2">
                      <input
                        id="pengalaman"
                        name="pengalaman"
                        value={pengalaman}
                        onChange={(e) => setPengalaman(e.target.value)}
                        autoComplete="pengalaman"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="col-span-3">
                    <label htmlFor="visi" className="block text-sm font-medium leading-6 text-gray-900">
                      Visi
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="visi"
                        id="visi"
                        value={visi}
                        onChange={(e) => setVisi(e.target.value)}
                        autoComplete="visi"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>
                  <div className="col-span-3">
                    <label htmlFor="Harga" className="block text-sm font-medium leading-6 text-gray-900">
                      Harga
                    </label>
                    <div className="mt-2">
  <input
    type="number"
    name="harga"
    id="harga"
    value={harga}
    onChange={(e) => setHarga(e.target.value)}
    autoComplete="harga"
    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2 appearance-none" // Menambahkan appearance-none untuk menghilangkan panah
  />
</div>

                  </div>
                </div>
                <div className="mt-5 flex items-center justify-end gap-x-6">
                  <button
                    data-modal-target="popup-modal"
                    data-modal-toggle="popup-modal"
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
                    Add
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

export default FormAddUser;
