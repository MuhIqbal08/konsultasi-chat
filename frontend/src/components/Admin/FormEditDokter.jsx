import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
const defaultProfile = require("../../assets/defaultProfile.png");

const FormEditDokter = () => {
  const [profilePicture, setProfilePicture] = useState(defaultProfile);
  const [savePicture, setSavePicture] = useState(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [spesialistList, setSpesialistList] = useState([]); // List of spesialist
  const [selectedSpesialist, setSelectedSpesialist] = useState(""); // Selected spesialist
  const [jenisKelamin, setJenisKelamin] = useState("");
  const [visi, setVisi] = useState("");
  const [pengalaman, setPengalaman] = useState("");
  const [message, setMessage] = useState("")
  const [showPassword , setShowPassword] = useState(false)
  const [showConfirmPassword , setShowConfirmPassword] = useState(false)
  const { id } = useParams();
  const navigate = useNavigate()

  console.log('spesialistList: ', spesialistList)

  const showPasswordHandler = () => {
    setShowPassword(!showPassword)
  }

  const showConfirmPasswordHandler = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  useEffect(() => {
    const getDokterById = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/dokter/${id}`);
        setName(response.data.name);
        setUsername(response.data.username);
        setSelectedSpesialist(response.data.spesialistId);
        setProfilePicture(response.data.profilePicture);
        setJenisKelamin(response.data.jenis_kelamin);
        setVisi(response.data.visi);
        setPengalaman(response.data.pengalaman);
        console.log('dokterById: ', response);
      } catch (error) {
        if (error.response) {
          setMessage(error.response.data.message);
        }
      }
    };

    const getSpesialist = async () => {
      try {
        const response = await axios.get('http://localhost:3500/spesialist');
        console.log('Spesialist List: ', response.data);
        setSpesialistList(response.data);
      } catch (error) {
        if (error.response) {
          setMessage(error.response.data.message);
        }
      }
    };

    getSpesialist();
    getDokterById();
  }, [id]);

  const handleUploadChange = (e) => {
    const file = e.target.files[0];
    console.log('editImageFile: ', URL.createObjectURL(file))
    console.log('editImage: ', (file))
    setProfilePicture(URL.createObjectURL(file))
    setSavePicture(file)
  };

  const updateDokter = async (e) => {
    e.preventDefault();
    console.log('Selected Spesialist:', selectedSpesialist); 
    const formData = new FormData();
    formData.append('name', name);
    formData.append('username', username);
    formData.append('password', password);
    formData.append('confirmPassword', confirmPassword);
    formData.append('spesialistId', selectedSpesialist);
    formData.append('jenis_kelamin', jenisKelamin);
    formData.append('pengalaman', pengalaman);
    formData.append('visi', visi);
    if (savePicture) {
      formData.append('profilePicture', savePicture);
    }

    try {
      await axios.patch(`http://localhost:3500/dokter/${id}`, formData);
      Swal.fire({
        icon: "success",
        title: "Pasien berhasil diedit",
        showConfirmButton: false,
        timer: 1500
      });
      navigate('/dokter');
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
          <form onSubmit={updateDokter}>
            {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p>}
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base font-bold leading-7 text-gray-900">
                  Edit User
                </h2>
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
                    <label
                      htmlFor="nama-lengkap"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Nama Lengkap
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="first-name"
                        id="first-name"
                        autoComplete="given-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="username"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Username
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="username"
                        id="username"
                        autoComplete="family-name"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Password
                    </label>
                    <div className="mt-2">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="********"
                        autoComplete="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                      {showPassword ? (
                        <FaEyeSlash
                          className="relative left-26rem bottom-6.5 cursor-pointer"
                          onClick={() => showPasswordHandler}
                        />
                      ) : (
                        <FaEye
                          className="relative left-26rem bottom-6.5 cursor-pointer"
                          onClick={() => showConfirmPasswordHandler}
                        />
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="ConfirmPassword"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Confirm Password
                    </label>
                    <div className="mt-2">
                      <input
                        id="ConfirmPassword"
                        name="ConfirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="********"
                        autoComplete="ConfirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                      {showConfirmPassword ? (
                        <FaEyeSlash
                          className="relative left-26rem bottom-6.5 cursor-pointer"
                          onClick={() => setShowConfirmPassword(false)}
                        />
                      ) : (
                        <FaEye
                          className="relative left-26rem bottom-6.5 cursor-pointer"
                          onClick={() => setShowConfirmPassword(true)}
                        />
                      )}
                    </div>
                  </div>
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="spesialist"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Spesialist
                    </label>
                    <div className="mt-2">
                      <select
                        id="spesialist"
                        name="spesialist"
                        autoComplete="spesialist-name"
                        value={selectedSpesialist}
                        onChange={(e) => setSelectedSpesialist(e.target.value)}
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 pl-2"
                      >
                        {spesialistList.map((spesialis) => (
                            <option key={spesialis.id} value={spesialis.id}>{spesialis.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-1">
                    <label
                      htmlFor="jenisKelamin"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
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

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="pengalaman"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Pengalaman
                    </label>
                    <div className="mt-2">
                      <input
                        id="pengalaman"
                        name="pengalaman"
                        type="text"
                        autoComplete="pengalaman"
                        value={pengalaman}
                        onChange={(e) => setPengalaman(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="col-span-full">
                    <label
                      htmlFor="visi"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Visi
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="visi"
                        id="visi"
                        autoComplete="visi"
                        value={visi}
                        onChange={(e) => setVisi(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-end gap-x-6">
                  <Link
                    to={'/dokter'}
                    type="button"
                    className="rounded-md bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  >
                    Cancel
                  </Link>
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

export default FormEditDokter;
