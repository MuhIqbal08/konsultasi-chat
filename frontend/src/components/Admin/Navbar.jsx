import React, { useEffect, useState } from "react";
import Swal from 'sweetalert2'
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, reset } from "../../features/authSlice";
import axios from "axios";
const logo = require("../../assets/MiLogo.png");
const defaultProfile = require("../../assets/defaultProfile.png")

const Navbar = () => {
  const [users, setUsers] = useState([])
  const [profilePicture, setProfilePicture] = useState(defaultProfile)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {user} = useSelector((state) => state.auth)

  const logout = () => {
    Swal.fire({
      icon: "success",
      title: "Anda berhasil logout",
      showConfirmButton: false,
      timer: 1000
    });
    setTimeout(() => {
      dispatch(LogOut());
      dispatch(reset());
      navigate("/"); 
    }, 1000)
  };
  
  useEffect(() => {
    const getAdmin = async() => {
      const response = await axios.get(`http://localhost:3500/admin/${user.uuid}`);
      setUsers(response.data);
      setProfilePicture(response.data.profilePicture)
      console.log('getAdmin: ', response.data);
    };
    if (user) {
      getAdmin()
    }
  }, [user])

  return (
    <div>
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end">
              <button
                data-drawer-target="logo-sidebar"
                data-drawer-toggle="logo-sidebar"
                aria-controls="logo-sidebar"
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              >
                <span className="sr-only">Open sidebar</span>
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    fillRule="evenodd"
                    d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
                  ></path>
                </svg>
              </button>
              <Link to={"/dashboard"} className="flex ms-2 md:me-24">
                <span className="self-center text-xl font-bold sm:text-2xl whitespace-nowrap text-dark hover:text-primary transition-all">
                  <span className="text-primary hover:text-dark transition-all">
                    Ad
                  </span>
                  min
                </span>
              </Link>
            </div>
            <div className="flex items-center">
              <div className="flex items-center ms-3 gap-4">
                <Link to={`/edit/admin/${user?.uuid}`}>
                <img src={profilePicture === null || profilePicture === '' ? defaultProfile : profilePicture} alt="" className="w-10 h-10 rounded-full cursor-pointer border border-primary"/>
                </Link>
                <div>
                  <button
                    onClick={logout}
                    type="button"
                    className="flex text-sm border border-primary bg-primary text-white py-1 px-5 font-semibold rounded hover:bg-white hover:text-primary hover:border hover:border-primary  transition-all"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
