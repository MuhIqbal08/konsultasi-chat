import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const FormEditUser = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [jenisKelamin, setJenisKelamn] = useState("");
  const [alamat, setAlamat] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [message, setMessage] = useState("")
  const { id } = useParams();
  const navigate = useNavigate()

  useEffect(() => {
    const getUserById = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/users/${id}`);
        setName(response.data.name);
        setUsername(response.data.username);
        setRole(response.data.role);
        setJenisKelamn(response.data.jenis_kelamin);
        setAlamat(response.data.alamat);
        setNoTelp(response.data.no_telp);
        console.log('editUserById: ', response)
      } catch (error) {
        if(error.response) {
          setMessage(error.response.data.message)
        }
      }
    };
    getUserById() 
  }, [id]);

  const updateUser = async(e) => {
    e.preventDefault()
    try {
      await axios.patch(`http://localhost:3500/users/${id}`, {
        name: name,
        username: username,
        password: password,
        confirmPassword: confirmPassword,
        role: role,
        jenis_kelamin: jenisKelamin,
        alamat: alamat,
        no_telp: noTelp,
      })
      navigate('/users')
    } catch (error) {
      if(error.response) {
        setMessage(error.response.data.message)
      }
    }
  }

  return (
    <div>
      <div className="p-4 sm:ml-64">
        <div className="p-4 border border-gray-200 border-dashed rounded-lg dark:border-gray-700 mt-14 min-h-fit">
          <form onSubmit={updateUser}>
          {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p> }
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base font-bold leading-7 text-gray-900">
                  Edit User
                </h2>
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
                        type="password"
                        placeholder="********"
                        autoComplete="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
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
                        type="password"
                        placeholder="********"
                        autoComplete="ConfirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-1">
                    <label
                      htmlFor="role"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Role
                    </label>
                    <div className="mt-2">
                      <select
                        id="role"
                        name="role"
                        autoComplete="role-name"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 pl-2"
                      >
                        <option>Admin</option>
                        <option>User</option>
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
                        onChange={(e) => setJenisKelamn(e.target.value)}
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 pl-2"
                      >
                        <option>Laki - laki</option>
                        <option>Perempuan</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="noTelp"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Nomor Telepon
                    </label>
                    <div className="mt-2">
                      <input
                        id="noTelp"
                        name="noTelp"
                        type="number"
                        autoComplete="noTelp"
                        value={noTelp}
                        onChange={(e) => setNoTelp(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>

                  <div className="col-span-full">
                    <label
                      htmlFor="alamat"
                      className="block text-sm font-medium leading-6 text-gray-900"
                    >
                      Alamat
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="alamat"
                        id="alamat"
                        autoComplete="alamat"
                        value={alamat}
                        onChange={(e) => setAlamat(e.target.value)}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-end gap-x-6">
                  <Link
                    to={'/users'}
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

export default FormEditUser;
