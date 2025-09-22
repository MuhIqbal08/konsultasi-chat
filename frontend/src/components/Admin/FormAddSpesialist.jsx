import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const FormAddSpesialist = () => {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const cancel = async (e) => {
    e.preventDefault()
    navigate(-1)
  }

  const addSpesialist = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3500/spesialist', {
        name: name,
      });
      Swal.fire({
        icon: 'success',
        title: 'Berhasil menambahan spesialis!',
        showConfirmButton: false,
        timer: 1000
      })
      navigate('/spesialist');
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
          <form onSubmit={addSpesialist}>
          {message && <p className="bg-red-300 w-full mb-2 p-2 rounded has-text-centered">{message}</p>}
            <div className="space-y-12">
              <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base font-bold leading-7 text-gray-900">Tambah Spesialis</h2>
                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                  <div className="col-span-full">
                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
                      Nama Spesialis
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autocomplete="name"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pl-2"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-end gap-x-6">
                  <Link to={'/spesialist'}
                    type="button"
                    className="rounded-md bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  >
                    Cancel
                  </Link>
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

export default FormAddSpesialist;
