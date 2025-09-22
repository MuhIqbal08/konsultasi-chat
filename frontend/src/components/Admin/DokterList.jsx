import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaUserPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const DokterList = () => {
  const [dokters, setDokters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState()

  useEffect(() => {
    getDokters();
  }, [])

  const getDokters = async() => {
    const response = await axios.get('http://localhost:3500/dokter');
    setDokters(response.data)
    console.log('getDokter: ', response.data)
  }

  const handleDelete = (dokterId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        deleteDokters(dokterId);
      }
    });
  };

  const deleteDokters = async (userId) => {
    try {
      const response = await axios.delete(`http://localhost:3500/dokter/${userId}`);
      setMessage(response.data.message)
      setStatus(response.status)
      getDokters();
      Swal.fire({
        title: "Deleted!",
        text: "Dokter berhasil dihapus!.",
        icon: "success"
      })
    } catch (error) {
      if(error.response) {
        setMessage(error.response.data.message)
      }
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredDokters = dokters.filter((dokter) =>
    dokter.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen px-2 pt-20  sm:ml-64">
      <div className="p-4 border border-gray-200 border-dashed rounded-lg dark:border-gray-700">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        {message && (
            <p className={`w-full mb-2 p-2 rounded has-text-centered ${status === 200 ? 'bg-green-300 text-green-700' : 'bg-red-300 text-red-700'}`}>
              {message}
            </p>
          )}
          <div className="flex pb-4 bg-white dark:bg-gray-900 justify-between">
            <label htmlFor="table-search" className="sr-only">
              Search
            </label>
            <div className="relative mt-1">
              <div className="absolute inset-y-0 rtl:inset-r-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                </svg>
              </div>
              <input
                type="text"
                id="table-search"
                className="block py-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Search for items"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            <div className="">
              <Link to={'/dokter/add'} className="bg-primary flex border items-center px-6 py-1 font-bold text-white rounded-lg border-primary hover:bg-white hover:text-primary hover:border-primary transition-all gap-2">
                <FaUserPlus /> Add Dokter
              </Link>
            </div>
          </div>
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="p-4">
                  No
                </th>
                <th scope="col" className="px-6 py-3">
                  Nama Dokter
                </th>
                <th scope="col" className="px-6 py-3">
                  Username
                </th>
                <th scope="col" className="px-6 py-3">
                  Role
                </th>
                <th scope="col" className="px-6 py-3">
                  Spesialist
                </th>
                <th scope="col" className="px-6 py-3">
                  Jenis Kelamin
                </th>
                <th scope="col" className="px-6 py-3">
                  Pengalaman
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredDokters.map((dokter, index) => (
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600" key={index}>
                <td className="w-4 p-4">{index + 1}</td>
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {dokter.name}
                </th>
                <td className="px-6 py-4">{dokter.username}</td>
                <td className="px-6 py-4">{dokter.role}</td>
                <td className="px-6 py-4">{dokter.spesialist.name}</td>
                <td className="px-6 py-4">{dokter.jenis_kelamin}</td>
                <td className="px-6 py-4">{dokter.pengalaman}</td>
                <td className="px-6 py-4 flex gap-2">
                  <Link to={`/dokter/edit/${dokter.uuid}`} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(dokter.uuid)} className="font-medium text-red-600 dark:text-blue-500 hover:underline transition-all">
                    Delete
                  </button>
                </td>
              </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DokterList;
