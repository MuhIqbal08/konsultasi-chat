import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserDoctor, faComment } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";
const defaultProfile = require("../../assets/defaultProfile.png");

const MenuUtamaUser = () => {
  const [spesialistList, setSpesialistList] = useState([]);
  const [spesialistSelected, setSpesialistSelected] = useState("1");
  const [profilePicture, setProfilePicture] = useState(defaultProfile);
  const [dokterList, setDokterList] = useState([]);

  const { user } = useSelector((state) => state.auth);
  console.log('user: ', user);

  const handleComment = async (dokter) => {
    const chats = {
      senderId: user?.uuid,
      receiverId: dokter
    }

    try {
      const { data } = await axios.get(`http://localhost:3500/chat/${dokter}/${user?.uuid}`)
      console.log('data: ', data);
      if (data.length === 0) return await axios.post('http://localhost:3500/chat', chats);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    const getSpesialist = async () => {
      try {
        const response = await axios.get("http://localhost:3500/spesialist");
        console.log("Spesialist List: ", response.data);
        setSpesialistList(response.data);
      } catch (error) {
        console.error("Error fetching spesialist list", error.message);
      }
    };
    getSpesialist();
  }, []);

  useEffect(() => {
    const getDokterBySpesialist = async () => {
      try {
        console.log('spesialistSelected: ', spesialistSelected);
        const response = await axios.get(
          `http://localhost:3500/dokter/spesialist/${spesialistSelected}`
        );
        console.log("DokterSpesialist: ", response.data);
        setDokterList(response.data);
      } catch (error) {
        console.log('Error dokter', error.message);
      }
    };
    getDokterBySpesialist();
  }, [spesialistSelected]);

  const buyKonsul = async (dokter) => {
    try {
      const response = await axios.post("http://localhost:3500/midtrans", {
        uuid: dokter.uuid,
        doctorName: dokter.name,
        harga: dokter.harga,
      });
  
      const result = response.data;
      window.snap.pay(result.token, {
        onSuccess: function(result){
          // Redirect ke halaman chat setelah sukses
          window.location.href = `/chat/dokter/${dokter.uuid}`;
        },
        onError: function(result){
          // Handle error
          console.error("Payment error:", result);
        }
      });
    } catch (error) {
      console.error("Error during konsul purchase:", error.response?.data?.message);
    }
  };
  

  return (
    <div>
      <main>
        <div>
          <div className="flex flex-col text-primary mt-10 mx-10">
            <div className="sm:col-span-1">
              <label
                htmlFor="jenisKelamin"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                Dokter Spesialis
              </label>
              <select
                id="dokterSpesialis"
                name="dokterSpesialis"
                autoComplete="dokterSpesialis-name"
                className="mb-4 w-52 rounded-md border p-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                onChange={(e) => setSpesialistSelected(e.target.value)}
              >
                {spesialistList.map((spesialist) => (
                  <option key={spesialist.id} value={spesialist.id}>
                    {spesialist.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col w-full py-5 gap-4">
            {dokterList.map((dokter) => (
              <div
                key={dokter.id}
                className="flex flex-col mx-10 px-5 items-center bg-white border border-gray-200 rounded-lg shadow sm:flex-row sm:max-w-screen hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
              >
                <img
                  src={
                    dokter.profilePicture === null || dokter.profilePicture === ""
                      ? defaultProfile
                      : dokter.profilePicture
                  }
                  alt="User"
                  className="w-20 h-20 rounded-full border border-primary"
                />
                <div className="flex flex-col justify-between p-4 leading-normal w-full">
                  <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {dokter.name}
                  </h5>
                  <p className="mb-1 text-base text-justify text-gray-700 dark:text-gray-400 font-normal">
                    {dokter.visi}
                  </p>
                  <div className="mb-1 flex gap-1 items-center text-gray-700 text-sm font-normal bg-slate-100 px-2 py-1 w-fit rounded">
                    <FontAwesomeIcon icon={faUserDoctor} />
                    <p>{dokter.pengalaman}</p>
                  </div>
                  <div className="w-full flex justify-between">
                    <div className="flex gap-1 items-center text-gray-700 text-base font-semibold">
                      <p>Rp. {dokter.harga}</p>
                    </div>
                    <button
                      onClick={() => buyKonsul(dokter)}
                      className="bg-primary px-4 py-1 cursor-pointer rounded text-white font-semibold border hover:border-primary hover:bg-white hover:text-primary transition-all"
                    >
                      Chat
                    </button>
                  </div>
                  <div className="flex flex-row text-primary transition-all gap-4 text-sm">
                    <Link to={`/chat/dokter/${dokter?.uuid}`} onClick={() => handleComment(dokter?.uuid)}>
                      <FontAwesomeIcon icon={faComment} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MenuUtamaUser;
