import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const RegisterUser = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("User");
  const [jenisKelamin, setJenisKelamin] = useState("Laki - laki");
  const [alamat, setAlamat] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [message, setMessage] = useState("");
  const [savePicture, setSavePicture] = useState(null);
  const navigate = useNavigate();

  const handleUploadChange = (e) => {
    const file = e.target.files[0]
    setSavePicture(file)
  };

  const addUser = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('username', username);
    formData.append('password', password);
    formData.append('confirmPassword', confirmPassword);
    formData.append('role', role);
    formData.append('jenis_kelamin', jenisKelamin);
    formData.append('alamat', alamat);
    formData.append('no_telp', noTelp);
    if (savePicture) {
      formData.append('profilePicture', savePicture);
    }

    try {
      await axios.post('http://localhost:3500/users', formData);
      navigate('/');
    } catch (error) {
      if (error) {
        setMessage(error.message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-primary flex content-center items-center justify-center">
      <div className="flex flex-col bg-white w-fit max-h-screen p-4 border-b rounded-xl text-center shadow-md md:mx-auto mx-4 overflow-y-auto">
        <span className="font-bold text-2xl mb-2 text-primary">
          Register
        </span>
        <form onSubmit={addUser} className="mb-2">
        {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p>}
          <div className="flex flex-col text-left text-dark">
            <div className="flex flex-col sm:flex-row">
              <div className="flex flex-col mr-0 sm:mr-4">
                <label htmlFor="name" className="font-semibold">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  name="name"
                  className="mb-2 w-full sm:w-52 border p-3 focus:border-primary"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="flex flex-col mr-0 sm:mr-4">
                <label htmlFor="username" className="font-medium">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="username"
                  name="username"
                  className="mb-2 w-full sm:w-52 border p-3 focus:border-primary"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row">
              <div className="flex flex-col mr-0 sm:mr-4">
                <label htmlFor="password" className="font-semibold">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Password"
                  name="password"
                  className="mb-2 w-full sm:w-52 border p-3 focus:border-primary"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
              </div>
              <div className="flex flex-col mr-0 sm:mr-4">
                <label htmlFor="confirmPassword" className="font-semibold">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  className="mb-2 w-full sm:w-52 border p-3 focus:border-primary"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row">
              <div className="flex flex-col mr-0 sm:mr-4">
                <label htmlFor="no_telp" className="font-medium">
                  Nomor Telepon
                </label>
                <input
                  type="text"
                  placeholder="Nomor Telepon"
                  name="no_telp"
                  className="mb-2 w-full sm:w-52 border p-3 focus:border-primary"
                  onChange={(e) => setNoTelp(e.target.value)}
                  value={noTelp}
                />
              </div>
              <div className="flex flex-col text-primary">
                <div className="sm:col-span-1">
                  <label
                    htmlFor="jenisKelamin"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Jenis Kelamin
                  </label>
                  <select
                    id="jenisKelamin"
                    name="jenisKelamin"
                    autoComplete="jenisKelamin-name"
                    value={jenisKelamin}
                    onChange={(e) => setJenisKelamin(e.target.value)}
                    className="mb-2 w-full sm:w-52 rounded-md border p-3 text-gray-900  ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                  >
                    <option value="Laki - laki">Laki - laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>
            </div>
            <div className=" w-full">
              <div className="flex flex-col">
                <label htmlFor="alamat" className="font-medium">
                  Alamat
                </label>
                <input
                  type="text"
                  placeholder="Alamat"
                  name="alamat"
                  className="mb-2 w-full border p-3 focus:border-primary"
                  onChange={(e) => setAlamat(e.target.value)}
                  value={alamat}
                />
              </div>
            </div>
            <div className="w-full">
            <div className='flex flex-col'>
              <label htmlFor="upload" className="font-medium">Foto Profil</label>
                  <input
                    type="file"
                    onChange={handleUploadChange}
                    className="block w-fit rounded bg-gray-200 mb-2 text-sm text-gray-500 file:me-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-green-700 hover:file:transition-all file:disabled:opacity-50 file:disabled:pointer-events-none dark:text-neutral-500 dark:file:bg-blue-500 dark:hover:file:bg-blue-400"
                  />
                </div>
            </div>
          </div>
          <button
            type="submit"
            className="bg-primary w-full hover:bg-green-800 p-3 rounded-md text-white font-bold my-2"
          >
            Register
          </button>
        </form>
        <h5 className="font-semibold">
          You already have account?{" "}
          <Link
            className="text-primary font-bold hover:text-green-800"
            to={"/"}
          >
            Login
          </Link>
        </h5>
      </div>
    </div>
  );
};

export default RegisterUser;
